package com.example.menu.counseling.model.vo;

import java.util.Date;

import lombok.Data;

@Data
public class CounselingSession {

	private Long sessionId;
	private Date createDate;
	private Long userNo;
}
