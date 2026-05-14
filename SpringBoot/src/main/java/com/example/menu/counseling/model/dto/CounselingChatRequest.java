package com.example.menu.counseling.model.dto;

import lombok.Data;

@Data
public class CounselingChatRequest {

	private Long sessionId;
	private String message;
}
