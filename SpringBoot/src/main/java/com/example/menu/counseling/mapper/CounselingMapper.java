package com.example.menu.counseling.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import com.example.menu.counseling.model.vo.CounselingMessage;
import com.example.menu.counseling.model.vo.CounselingSession;

@Mapper
public interface CounselingMapper {

	void insertChatSession(CounselingSession session);
	
	void insertChatMsg(CounselingMessage message);
	
	List<CounselingMessage> selectChatMsgList(Long sessionId);
	
	
}
