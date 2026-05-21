package com.example.menu.search.model.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.menu.search.model.dto.SearchDTO;
import com.example.menu.search.model.mapper.SearchMapper;

@Slf4j
@Service
@RequiredArgsConstructor
public class SearchServiceImpl implements SearchService {

    private final SearchMapper searchMapper;

    // =================================================================
    // 1. 한국어 원문 검색 구현
    // =================================================================
    @Override
    public List<SearchDTO> executeKoreanSearch(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return List.of();
        }
        return searchMapper.searchAll(keyword.trim());
    }

    // =================================================================
    // 2. 일본어 통합 유연 검색 기능
    // =================================================================
    @Override
    public List<SearchDTO> executeUnifiedSearch(String keyword) {
        log.debug("일본어 통합 검색 실행 - 검색 키워드: {}", keyword);
        
        if (keyword == null || keyword.trim().length() < 2) {
            log.debug("검색어가 2글자 미만이므로 검색을 수행하지 않습니다.");
            return List.of();
        }
        
        String trimmedKeyword = keyword.trim();
        
        String keywordKana = convertHiraganaToKatakana(trimmedKeyword);
        String keywordHira = convertKatakanaToHiragana(trimmedKeyword);

        Map<String, Object> paramMap = new HashMap<>();
        paramMap.put("keyword", trimmedKeyword);
        paramMap.put("keywordKana", keywordKana);
        paramMap.put("keywordHira", keywordHira);

        return searchMapper.searchAllInJapanese(paramMap);
    }

    // =================================================================
    // 3. 게시글 등록 시 호출할 일본어 번역 캐시 빌드 및 저장 기능
    // =================================================================
    @Transactional
    @Override
    public void saveTranslationCache(long postId, String originalText, String targetLang, String type) { // 💡 매개변수에 String type 추가 완료
        log.info("번역 캐시 생성 요청 접수 - 타입: {}, 발급된 ID: {}, 원문: {}", type, postId, originalText);

        if (originalText == null || originalText.matches("^[0-9\\s]+$") || originalText.matches(".*[ㄱ-ㅎㅏ-ㅣ]{3,}.*")) {
            log.warn("의미 없는 텍스트 유입으로 AI 번역을 스킵하고 원문 그대로 캐싱합니다: {}", originalText);
            
            Map<String, Object> cacheMap = new HashMap<>();
            cacheMap.put("postId", postId);
            cacheMap.put("type", type); // 💡 방어 코드 블록 내 type 정상 바인딩
            cacheMap.put("original", originalText);
            cacheMap.put("translated", originalText); 
            cacheMap.put("targetLang", targetLang);
            
            searchMapper.insertTranslationCache(cacheMap);
            return;
        }

        try {
            // TODO: 실제 프로젝트의 OpenAI 통신 서비스 구동 시 아래 더미 문자열을 대체하세요.
            String translatedText = "新しい投稿"; 

            if (translatedText.contains("翻訳できません") || translatedText.contains("申し訳ありません")) {
                log.warn("OpenAI 번역 거부 안내 멘트가 감지되어 원문으로 대체 저장합니다.");
                translatedText = originalText;
            }

            Map<String, Object> cacheMap = new HashMap<>();
            cacheMap.put("postId", postId);
            cacheMap.put("type", type); // 💡 이제 변수 에러 없이 정상 매핑됩니다.
            cacheMap.put("original", originalText);
            cacheMap.put("translated", translatedText.trim());
            cacheMap.put("targetLang", targetLang);

            searchMapper.insertTranslationCache(cacheMap);
            log.info("TRANSLATION_CACHE 테이블 매핑 성공 (ID: {}, TYPE: {})", postId, type);

        } catch (Exception e) {
            log.error("AI 번역 캐시 적재 중 에러 발생: ", e);
            throw e; 
        }
    }

    // =================================================================
    // 📌 내부 유틸리티 메서드 (일본어 문자열 변환기)
    // =================================================================
    private String convertHiraganaToKatakana(String input) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < input.length(); i++) {
            char c = input.charAt(i);
            if (c >= '\u3041' && c <= '\u3096') sb.append((char) (c + 0x0060));
            else sb.append(c);
        }
        return sb.toString();
    }

    private String convertKatakanaToHiragana(String input) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < input.length(); i++) {
            char c = input.charAt(i);
            if (c >= '\u30A1' && c <= '\u30F6') sb.append((char) (c - 0x0060));
            else sb.append(c);
        }
        return sb.toString();
    }
}