package com.example.menu.search.model.service;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Stream;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import com.example.menu.search.model.dto.SearchDTO;
import com.example.menu.search.model.mapper.SearchMapper;

@Slf4j
@Service
@RequiredArgsConstructor
public class SearchServiceImpl implements SearchService {

    private final SearchMapper searchMapper;

    private final RestTemplate restTemplate = new RestTemplate();

    @Value("${ai.server.url}")
    private String aiServerUrl;

    // =========================================================
    // 1. 한국어 검색
    // =========================================================
    @Override
    public List<SearchDTO> executeKoreanSearch(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return List.of();
        }
        return searchMapper.searchAll(keyword.trim());
    }

    // =========================================================
    // 2. 일본어 통합 검색
    // =========================================================
    @Override
    public List<SearchDTO> executeUnifiedSearch(String keyword) {

        log.info("일본어 통합 검색 요청 접수: {}", keyword);

        if (keyword == null || keyword.trim().length() < 2) {
            return List.of();
        }

        String trimmed = keyword.trim();
        List<String> searchTerms = extractSearchTerms(trimmed);
        if (searchTerms.isEmpty()) {
            return List.of();
        }

        String normalizedForTranslation = String.join(" ", searchTerms);
        String koKeyword = "";
        String retranslated = "";

        try {
            koKeyword = translateText(normalizedForTranslation, "ja", "ko");
            log.info("실시간 역번역 성공: [{}] -> [{}]", normalizedForTranslation, koKeyword);

            if (koKeyword != null && !koKeyword.isBlank()) {
                retranslated = translateText(koKeyword, "ko", "ja");
                log.info("재번역 성공: [{}] -> [{}]", koKeyword, retranslated);
            }
        } catch (Exception e) {
            log.error("AI 서버 역번역 통신 실패 (캐시 및 일어 조건으로 대체)", e);
        }

        Map<String, Object> paramMap = new HashMap<>();
        paramMap.put("searchTerms", buildSearchTerms(searchTerms));
        paramMap.put("koKeyword", koKeyword);
        paramMap.put("retranslated", retranslated);

        return searchMapper.searchAllInJapanese(paramMap);
    }

    private List<String> extractSearchTerms(String keyword) {
        if (keyword == null) {
            return List.of();
        }

        return Arrays.stream(keyword
                .replaceAll("[^\\p{L}\\p{Nd}]+", " ")
                .trim()
                .split("\\s+"))
            .filter(term -> !term.isBlank())
            .toList();
    }

    private List<String> buildSearchTerms(List<String> terms) {
        return terms.stream()
            .flatMap(term -> Stream.of(
                term,
                convertHiraganaToKatakana(term),
                convertKatakanaToHiragana(term)
            ))
            .filter(Objects::nonNull)
            .map(String::trim)
            .filter(t -> !t.isBlank())
            .distinct()
            .toList();
    }

    // =========================================================
    // 3. 번역 캐시 저장 (독립 트랜잭션)
    // =========================================================
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    @Override
    public void saveTranslationCache(
            long postId,
            String originalText,
            String targetLang,
            String type
    ) {
        log.info("번역 캐시 저장 요청 - type={}, postId={}", type, postId);

        if (originalText == null || originalText.trim().isEmpty()) {
            return;
        }

        try {
            String trimmedOriginal = originalText.trim();
            String translatedText = translateText(trimmedOriginal, "ko", "ja");

            // ✅ 번역 실패 / 원문과 동일 / 일본어 미포함 시 저장 스킵
            if (translatedText == null
                    || translatedText.isBlank()
                    || translatedText.equals(trimmedOriginal)
                    || !containsJapanese(translatedText)) {
                log.warn("번역 결과 유효하지 않음 - postId={}, 캐시 저장 스킵 (translated={})",
                        postId, translatedText);
                return;
            }

            Map<String, Object> cacheMap = new HashMap<>();
            cacheMap.put("postId", postId);
            cacheMap.put("type", type);
            cacheMap.put("original", trimmedOriginal);
            cacheMap.put("translated", translatedText.trim());
            cacheMap.put("targetLang", targetLang);

            searchMapper.insertTranslationCache(cacheMap);
            log.info("번역 캐시 저장 완료 - postId={}, translated={}", postId, translatedText);

        } catch (Exception e) {
            log.error("번역 캐시 저장 중 예외 발생", e);
            throw e;
        }
    }

    // =========================================================
    // 4. 공통 번역 메서드
    // =========================================================
    private String translateText(String text, String src, String target) {
        try {
            Map<String, String> requestBody = new HashMap<>();
            requestBody.put("text", text);
            requestBody.put("src", src);
            requestBody.put("target", target);

            log.info("번역 API 요청: {} -> {}, text={}", src, target, text);

            @SuppressWarnings("unchecked")
            Map<String, Object> response = restTemplate.postForObject(
                    aiServerUrl + "/translate", requestBody, Map.class);

            if (response != null && response.get("translatedText") != null) {
                String result = response.get("translatedText").toString();
                log.info("번역 API 응답: {}", result);
                return result;
            }
        } catch (Exception e) {
            log.error("번역 API 호출 실패: {} -> {}, text={}", src, target, text, e);
        }
        return "";
    }

    // =========================================================
    // 5. 일본어 변환 유틸리티
    // =========================================================
    private String convertHiraganaToKatakana(String input) {
        if (input == null) return "";

        StringBuilder sb = new StringBuilder();
        for (char c : input.toCharArray()) {
            if (c >= '\u3041' && c <= '\u3096') sb.append((char) (c + 0x60));
            else sb.append(c);
        }
        return sb.toString();
    }

    private String convertKatakanaToHiragana(String input) {
        if (input == null) return "";

        StringBuilder sb = new StringBuilder();
        for (char c : input.toCharArray()) {
            if (c >= '\u30A1' && c <= '\u30F6') sb.append((char) (c - 0x60));
            else sb.append(c);
        }
        return sb.toString();
    }

    // =========================================================
    // 6. 번역 조회
    // =========================================================
    @Override
    public String getTranslation(Long postId, String targetLang) {
        return searchMapper.selectTranslation(postId, targetLang);
    }

    // =========================================================
    // 7. 일본어 포함 여부 검증
    // =========================================================
    private boolean containsJapanese(String text) {
        if (text == null) return false;
        for (char c : text.toCharArray()) {
            if ((c >= '\u3040' && c <= '\u309F') || // 히라가나
                (c >= '\u30A0' && c <= '\u30FF') || // 가타카나
                (c >= '\u4E00' && c <= '\u9FFF')) {  // 한자 (CJK)
                return true;
            }
        }
        return false;
    }
}