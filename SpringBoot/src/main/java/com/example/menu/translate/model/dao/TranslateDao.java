package com.example.menu.translate.model.dao;

import java.util.HashMap;
import java.util.Map;

import org.mybatis.spring.SqlSessionTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository
public class TranslateDao {

    @Autowired
    private SqlSessionTemplate sqlSession;

    // 캐시 조회
    public Map<String, Object> getCache(String original, String targetLang, String type, Long postId) {

        Map<String, Object> params = new HashMap<>();
        params.put("original", original);
        params.put("targetLang", targetLang);
        params.put("type", type);
        params.put("postId", postId);

        return sqlSession.selectOne("translate.getCache", params);
    }

    // 캐시 저장 (MERGE)
    public void saveCache(String original,
                          String translated,
                          String targetLang,
                          String type,
                          Long postId) {

        Map<String, Object> params = new HashMap<>();
        params.put("original", original);
        params.put("translated", translated);
        params.put("targetLang", targetLang);
        params.put("type", type);
        params.put("postId", postId);

        sqlSession.insert("translate.saveCache", params);
    }
}