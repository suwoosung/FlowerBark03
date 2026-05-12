package com.example.menu.counseling.service;

import org.springframework.stereotype.Service;

import com.example.menu.counseling.client.AiChatClient;
import com.example.menu.counseling.model.dto.CounselingChatRequest;
import com.example.menu.counseling.model.dto.CounselingChatResponse;

@Service
public class CounselingServiceImpl implements CounselingService {

	private final AiChatClient aiChatClient;
	
	public CounselingServiceImpl(AiChatClient aiChatClient) {
		this.aiChatClient = aiChatClient;
	}
	
	@Override
	public CounselingChatResponse chat(CounselingChatRequest request) {
		String answer = aiChatClient.requestAnswer(request.getMessage());
		
		CounselingChatResponse response = new CounselingChatResponse();
		response.setAnswer(answer);
		
		return response;
	}
}
