package com.example.menu.translate.model.service;

import java.util.Map;

import org.springframework.stereotype.Service;

import com.example.menu.translate.model.dao.TranslateDao;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class TranslateService {

    private final TranslateDao translateDao;

    public String getCache(String original, String targetLang) {
        Map<String, Object> result = translateDao.getCache(original, targetLang);
        return result != null ? (String) result.get("TRANSLATED") : null;
    }

    public void saveCache(String original, String translated, String targetLang) {
        try {
            translateDao.saveCache(original, translated, targetLang);
        } catch (Exception e) {
            // 중복 저장 무시
        }
    }
}

