package com.example.menu.diary.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.menu.diary.model.dto.DiaryDto;
import com.example.menu.diary.model.service.DiaryService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/diaries")
public class DiaryController {

    private final DiaryService diaryService;

    @PostMapping
    public ResponseEntity<DiaryDto.Response> create(
            @RequestBody DiaryDto.Request dto,
            Authentication authentication
    ) {
        Long userNo = (Long) authentication.getPrincipal();
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(diaryService.create(dto, userNo));
    }

    @GetMapping
    public ResponseEntity<List<DiaryDto.Response>> getList(Authentication authentication) {
        Long userNo = (Long) authentication.getPrincipal();
        return ResponseEntity.ok(diaryService.getList(userNo));
    }

    @GetMapping("/{diaryId}")
    public ResponseEntity<DiaryDto.Response> getOne(
            @PathVariable Long diaryId,
            Authentication authentication
    ) {
        Long userNo = (Long) authentication.getPrincipal();
        return ResponseEntity.ok(diaryService.getOne(diaryId, userNo));
    }

    @PutMapping("/{diaryId}")
    public ResponseEntity<DiaryDto.Response> update(
            @PathVariable Long diaryId,
            @RequestBody DiaryDto.Request dto,
            Authentication authentication
    ) {
        Long userNo = (Long) authentication.getPrincipal();
        return ResponseEntity.ok(diaryService.update(diaryId, dto, userNo));
    }

    @DeleteMapping("/{diaryId}")
    public ResponseEntity<Void> delete(
            @PathVariable Long diaryId,
            Authentication authentication
    ) {
        Long userNo = (Long) authentication.getPrincipal();
        diaryService.delete(diaryId, userNo);
        return ResponseEntity.noContent().build();
    }
}
