package com.example.menu.search.model.service;

import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import com.example.menu.search.model.dto.SearchDTO;
import com.example.menu.search.model.mapper.SearchMapper;

@Slf4j
@Service
@RequiredArgsConstructor
public class SearchServiceImpl implements SearchService {

    private final SearchMapper searchMapper;

    @Override
    public List<SearchDTO> executeUnifiedSearch(String keyword) {
        log.debug("통합 검색 실행 - 검색 키워드: {}", keyword);
        
        // 검색어가 빈 값이거나 공백만 있을 경우 빈 리스트 반환 방어 코드
        if (keyword == null || keyword.trim().isEmpty()) {
            return List.of();
        }
        
        return searchMapper.searchAll(keyword.trim());
    }
}