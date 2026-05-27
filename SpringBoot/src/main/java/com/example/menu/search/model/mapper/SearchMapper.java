package com.example.menu.search.model.mapper;

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import com.example.menu.search.model.dto.SearchDTO;

@Mapper
public interface SearchMapper {

    /**
     * 키워드를 기반으로 한국어 통합 검색 결과 조회
     * @param keyword 검색어
     * @return 검색 결과 리스트 (community, diary)
     */
    List<SearchDTO> searchAll(
            @Param("keyword") String keyword
    );

    /**
     * 일본어 유연 검색
     * (히라가나/가타카나 교차 검색 지원)
     *
     * @param paramMap
     * keyword
     * keywordKana
     * keywordHira
     *
     * @return 검색 결과 리스트 (community, diary)
     */
    List<SearchDTO> searchAllInJapanese(
            Map<String, Object> paramMap
    );

    /**
     * 번역 캐시 저장
     *
     * @param cacheMap
     * postId
     * type (community 또는 diary)
     * original
     * translated
     * targetLang
     */
    void insertTranslationCache(
            Map<String, Object> cacheMap
    );

	String selectTranslation(Long postId, String targetLang);
}