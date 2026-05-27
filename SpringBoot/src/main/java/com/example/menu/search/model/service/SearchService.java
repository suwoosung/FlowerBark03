package com.example.menu.search.model.service;

import java.util.List;
import com.example.menu.search.model.dto.SearchDTO;

public interface SearchService {
    
    // 한국어 원문 통합 검색
    List<SearchDTO> executeKoreanSearch(String keyword);

    // 일본어 유연 유니코드 변환 검색
    List<SearchDTO> executeUnifiedSearch(String keyword);
    
    // 게시글 등록 시 연동할 번역 캐시 빌드 및 저장 (💡 String type 추가됨)
    void saveTranslationCache(long postId, String originalText, String targetLang, String type);

	String getTranslation(Long postId, String string);
}