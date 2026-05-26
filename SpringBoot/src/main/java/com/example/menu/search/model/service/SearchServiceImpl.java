package com.example.menu.search.model.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation; // 🚨 트랜잭션 전파 속성을 위해 추가
import org.springframework.transaction.annotation.Transactional;

import com.example.menu.search.model.dto.SearchDTO;
import com.example.menu.search.model.mapper.SearchMapper;

@Slf4j
@Service
@RequiredArgsConstructor
public class SearchServiceImpl implements SearchService {

    private final SearchMapper searchMapper;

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

        log.debug("일본어 검색: {}", keyword);

        if (keyword == null || keyword.trim().length() < 2) {
            return List.of();
        }

        String trimmed = keyword.trim();

        Map<String, Object> paramMap = new HashMap<>();
        paramMap.put("keyword", trimmed);
        paramMap.put("keywordKana", convertHiraganaToKatakana(trimmed));
        paramMap.put("keywordHira", convertKatakanaToHiragana(trimmed));

        return searchMapper.searchAllInJapanese(paramMap);
    }

    // =========================================================
    // 3. 번역 캐시 저장 (독립 트랜잭션 REQUIRES_NEW 격리 완료)
    // =========================================================
    /**
     * 🚨 [트랜잭션 완전 격리 해법]
     * propagation = Propagation.REQUIRES_NEW 속성을 부여합니다.
     * 호출한 부모(CommunityService)의 트랜잭션을 일시 정지(Suspend)시키고, 
     * 본인만의 완전히 새로운 물리적 트랜잭션을 생성해 실행합니다.
     * * 결과적으로 여기서 ORA-00001(유니크 에러)이 터져 롤백 낙인이 찍히더라도, 
     * 본인 트랜잭션만 폭파되고 부모 트랜잭션(게시글 작성/수정)에는 아무런 영향을 주지 않습니다.
     */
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
            String translatedText = "新しい投稿"; // TODO AI 번역

            Map<String, Object> cacheMap = new HashMap<>();

            /**
             * 🔥 핵심 포인트
             * postId = business key (PK 아님)
             */
            cacheMap.put("postId", postId);
            cacheMap.put("type", type);
            cacheMap.put("original", originalText);
            cacheMap.put("translated", translatedText.trim());
            cacheMap.put("targetLang", targetLang);

            searchMapper.insertTranslationCache(cacheMap);

        } catch (Exception e) {
            log.error("번역 캐시 저장 실패 (독립 트랜잭션 내 예외 발생)", e);
            throw e; // 여기서 던진 예외는 CommunityService의 try-catch가 안전하게 흡수합니다.
        }
    }

    // =========================================================
    // 일본어 변환 유틸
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
}