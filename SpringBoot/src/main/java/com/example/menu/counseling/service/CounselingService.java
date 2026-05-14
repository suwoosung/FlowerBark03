package com.example.menu.counseling.service;

import com.example.menu.counseling.model.dto.CounselingChatRequest;
import com.example.menu.counseling.model.dto.CounselingChatResponse;

public interface CounselingService {
	
	CounselingChatResponse chat(CounselingChatRequest request, Long userNo);

}
