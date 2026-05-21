package com.example.menu.counseling.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.menu.counseling.model.dto.CounselingChatRequest;
import com.example.menu.counseling.model.dto.CounselingChatResponse;
import com.example.menu.counseling.service.CounselingService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/counseling")
public class CounselingController {

    private final CounselingService counselingService;

    @PostMapping("/chat")
    public ResponseEntity<CounselingChatResponse> chat(
            @RequestBody CounselingChatRequest request,
            Authentication authentication
    ) {
        Long userNo = (Long) authentication.getPrincipal();

        CounselingChatResponse response =
                counselingService.chat(request, userNo);

        return ResponseEntity.ok(response);
    }
}
