package com.example.menu.counseling.model.vo;

import java.util.Date;

import lombok.Data;

@Data
public class CounselingMessage {

	private Long msgId;
	private String sender;
	private String content;
	private Date createDate;
	private Long sessionId;
}
