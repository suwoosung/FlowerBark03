package com.example.menu.search.controller;

import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.example.menu.search.model.dto.SearchDTO;
import com.example.menu.search.model.service.SearchService;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/search") // Context Path 적용으로 인해 실제 경로는 /api/search 가 됩니다.
public class SearchController {

    private final SearchService searchService;

    /**
     * 홈페이지 전체 통합 검색 API
     * 요청 예시: GET http://localhost:8081/api/search?keyword=어르신
     */
    @GetMapping
    public ResponseEntity<List<SearchDTO>> unifiedSearch(@RequestParam("keyword") String keyword) {
        log.info("통합 검색 요청 접수 -> keyword: {}", keyword);
        
        List<SearchDTO> searchResults = searchService.executeUnifiedSearch(keyword);
        
        return ResponseEntity.ok(searchResults);
    }
}