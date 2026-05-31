package com.example.menu.translate.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.menu.translate.model.service.TranslateService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/translate")
public class TranslateController {

    private final TranslateService translateService;

    // 캐시 조회 (수정됨)
    @GetMapping("/cache")
    public ResponseEntity<?> getCache(
            @RequestParam String original,
            @RequestParam String targetLang,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) Long postId) {

        System.out.println("✅ 캐시 조회 요청 - original: " + original
                + ", targetLang: " + targetLang
                + ", type: " + type
                + ", postId: " + postId);

        String translated = translateService.getCache(
                original,
                targetLang,
                type,
                postId
        );

        if (translated != null) {
            return ResponseEntity.ok(Map.of("translated", translated));
        }

        return ResponseEntity.noContent().build();
    }

    // 캐시 저장 (수정됨)
    @PostMapping("/cache")
    public ResponseEntity<?> saveCache(@RequestBody Map<String, Object> body) {

        System.out.println("✅ 캐시 저장 요청 - " + body);

        translateService.saveCache(
                (String) body.get("original"),
                (String) body.get("translated"),
                (String) body.get("targetLang"),
                (String) body.get("type"),
                body.get("postId") != null ? Long.valueOf(body.get("postId").toString()) : null
        );

        return ResponseEntity.ok().build();
    }

    @PostMapping
    public ResponseEntity<?> translate(@RequestBody Map<String, String> body) {
        String original = body.get("original");
        String targetLang = body.get("targetLang");

        String translated = translateService.translate(original, targetLang);

        if (translated == null || translated.isBlank()) {
            return ResponseEntity.status(502).body(Map.of("message", "번역 결과를 가져오지 못했습니다."));
        }

        return ResponseEntity.ok(Map.of("translated", translated));
    }
}