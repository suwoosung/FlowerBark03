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
@RequestMapping("/search") 
public class SearchController {

    private final SearchService searchService;

    /**
     * 홈페이지 다국어 통합 검색 API
     * 요청 예시: GET http://localhost:8081/api/search?keyword=테스트&lang=ko
     */
    @GetMapping
    public ResponseEntity<List<SearchDTO>> unifiedSearch(
            @RequestParam("keyword") String keyword,
            @RequestParam(value = "lang", defaultValue = "ko") String lang) {
        
        log.info("통합 검색 요청 접수 -> 언어 모드: {}, 검색어: {}", lang, keyword);
        
        List<SearchDTO> searchResults;
        
        if ("jp".equalsIgnoreCase(lang)) {
            searchResults = searchService.executeUnifiedSearch(keyword);
        } else {
            searchResults = searchService.executeKoreanSearch(keyword);
        }
        
        return ResponseEntity.ok(searchResults);
    }
}