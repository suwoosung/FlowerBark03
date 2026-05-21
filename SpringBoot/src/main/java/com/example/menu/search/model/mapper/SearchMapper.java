package com.example.menu.search.model.mapper;

import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import com.example.menu.search.model.dto.SearchDTO;

@Mapper
public interface SearchMapper {
    /**
     * 키워드를 기반으로 통합 검색 결과를 조회합니다.
     * @param keyword 검색어
     * @return 검색된 결과 리스트
     */
    List<SearchDTO> searchAll(@Param("keyword") String keyword);
}