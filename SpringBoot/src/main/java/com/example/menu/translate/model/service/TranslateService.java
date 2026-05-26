package com.example.menu.translate.model.service;

import java.util.Map;

import org.springframework.stereotype.Service;

import com.example.menu.translate.model.dao.TranslateDao;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class TranslateService {

    private final TranslateDao translateDao;

    // 캐시 조회
    public String getCache(String original,
                           String targetLang,
                           String type,
                           Long postId) {

        Map<String, Object> result =
                translateDao.getCache(original, targetLang, type, postId);

        return result != null
                ? (String) result.get("TRANSLATED")
                : null;
    }

    // 캐시 저장
    public void saveCache(String original,
                          String translated,
                          String targetLang,
                          String type,
                          Long postId) {

        try {
            translateDao.saveCache(original, translated, targetLang, type, postId);
        } catch (Exception e) {
            // 중복/경쟁 저장은 무시 (캐시니까 허용)
        }
    }
}