package com.example.menu.search.model.service;

import java.util.List;
import com.example.menu.search.model.dto.SearchDTO;

public interface SearchService {
    List<SearchDTO> executeUnifiedSearch(String keyword);
}
