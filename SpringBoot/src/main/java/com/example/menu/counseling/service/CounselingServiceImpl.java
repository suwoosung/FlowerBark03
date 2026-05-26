package com.example.menu.counseling.service;

import org.springframework.stereotype.Service;

import com.example.menu.counseling.client.AiChatClient;
import com.example.menu.counseling.mapper.CounselingMapper;
import com.example.menu.counseling.model.dto.CounselingChatRequest;
import com.example.menu.counseling.model.dto.CounselingChatResponse;
import com.example.menu.counseling.model.vo.CounselingMessage;
import com.example.menu.counseling.model.vo.CounselingSession;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CounselingServiceImpl implements CounselingService {

	private final CounselingMapper counselingMapper;
	private final AiChatClient aiChatClient;
	
	@Override
	public CounselingChatResponse chat(
			CounselingChatRequest request,
			Long userNo) {
		
		Long sessionId = request.getSessionId();
		
		// 세션 생성
		if(sessionId == null) {
			CounselingSession session = new CounselingSession();
			session.setUserNo(userNo);
			
			counselingMapper.insertChatSession(session);
			
			sessionId = session.getSessionId();
		}
		
		// USER 메시지 저장
		CounselingMessage userMessage = new CounselingMessage();
		
		userMessage.setSessionId(sessionId);
		userMessage.setSender("USER");
		userMessage.setContent(request.getMessage());
		
		counselingMapper.insertChatMsg(userMessage);
		
		// 새로 생성된 sessionId를 request에도 반영
		request.setSessionId(sessionId);
		request.setUserNo(userNo);

		// FastAPI 호출
		CounselingChatResponse response = 
		        aiChatClient.chat(request);
		
		// AI 메시지 저장
		CounselingMessage aiMessage = new CounselingMessage();
		
		aiMessage.setSessionId(sessionId);
		aiMessage.setSender("ASSISTANT");
		aiMessage.setContent(response.getAnswer());
		
		counselingMapper.insertChatMsg(aiMessage);
		
		// sessionId 반환
		response.setSessionId(sessionId);
		
		return response;
	}
	
	
}
