package com.example.menu.translate.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.menu.translate.model.service.TranslateService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/translate")
public class TranslateController {

    private final TranslateService translateService;

    // 캐시 조회
    @GetMapping("/cache")
    public ResponseEntity<?> getCache(
            @RequestParam String original,
            @RequestParam String targetLang) {
        System.out.println("✅ 캐시 조회 요청 - original: " + original + ", targetLang: " + targetLang); // ✅ 추가
        String translated = translateService.getCache(original, targetLang);
        if (translated != null) {
            return ResponseEntity.ok(Map.of("translated", translated));
        }
        return ResponseEntity.noContent().build();
    }

    // 캐시 저장
    @PostMapping("/cache")
    public ResponseEntity<?> saveCache(@RequestBody Map<String, String> body) {
        System.out.println("✅ 캐시 저장 요청 - " + body); // ✅ 추가
        translateService.saveCache(
            body.get("original"),
            body.get("translated"),
            body.get("targetLang")
        );
        return ResponseEntity.ok().build();
    }
}
