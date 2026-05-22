package com.example.menu.counseling.model.dto;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;

@Data
public class CounselingChatRequest {

    private Long sessionId;
    
    @JsonProperty("user_no")
    private Long userNo;

    private String message;

    @JsonProperty("recent_messages")
    private List<CounselingMessageDto> recentMessages;
}