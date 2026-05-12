package com.example.menu.counseling.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.menu.counseling.model.dto.CounselingChatRequest;
import com.example.menu.counseling.model.dto.CounselingChatResponse;
import com.example.menu.counseling.service.CounselingService;

@RestController
@RequestMapping("/counseling")
public class CounselingController {
	
	private final CounselingService counselingService;
	
	public CounselingController(CounselingService counselingService) {
		this.counselingService = counselingService;
	}
	
	@PostMapping("/chat")
	public ResponseEntity<CounselingChatResponse> chat(@RequestBody CounselingChatRequest request){
		return ResponseEntity.ok(counselingService.chat(request));
	}
}
