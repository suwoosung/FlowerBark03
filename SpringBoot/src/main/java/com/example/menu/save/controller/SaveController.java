package com.example.menu.save.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import com.example.menu.save.dto.GameSaveDto;
import com.example.menu.save.service.SaveService;
import com.example.menu.security.model.dto.AuthDto.User;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/save")
public class SaveController {

    private final SaveService saveService;

    // 📌 데이터 불러오기
    @GetMapping
    public GameSaveDto load(@AuthenticationPrincipal Object principal) {

        Long userNo = extractUserNo(principal);
        return saveService.load(userNo);
    }

    // 📌 데이터 저장
    @PostMapping
    public void save(@AuthenticationPrincipal Object principal,
                     @RequestBody GameSaveDto data) {

        Long userNo = extractUserNo(principal);
        saveService.save(userNo, data);
    }

    // 📌 데이터 삭제
    @DeleteMapping
    public void delete(@AuthenticationPrincipal Object principal) {

        Long userNo = extractUserNo(principal);
        saveService.delete(userNo);
    }

    // 🔥 principal 타입 안전 처리
    private Long extractUserNo(Object principal) {

        if (principal instanceof Long) {
            return (Long) principal;
        }

        if (principal instanceof String) {
            return Long.parseLong((String) principal);
        }

        // 필요 시 CustomUser 적용 가능
        throw new IllegalStateException("Invalid principal type: " + principal);
    }
}