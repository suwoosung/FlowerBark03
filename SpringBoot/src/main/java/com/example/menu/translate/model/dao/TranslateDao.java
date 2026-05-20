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

    public Map<String, Object> getCache(String original, String targetLang) {
        Map<String, String> params = new HashMap<>();
        params.put("original", original);
        params.put("targetLang", targetLang);
        return sqlSession.selectOne("translate.getCache", params);
    }

    public void saveCache(String original, String translated, String targetLang) {
        Map<String, String> params = new HashMap<>();
        params.put("original", original);
        params.put("translated", translated);
        params.put("targetLang", targetLang);
        sqlSession.insert("translate.saveCache", params);
    }
}