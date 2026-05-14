package com.example.menu.security.model.dao;

import java.util.Map;

import org.mybatis.spring.SqlSessionTemplate;
import org.springframework.stereotype.Repository;

import com.example.menu.security.model.dto.AuthDto.User;
import com.example.menu.security.model.dto.AuthDto.UserAuthority;
import com.example.menu.security.model.dto.AuthDto.UserCredential;
import com.example.menu.security.model.dto.AuthDto.UserIdentities;

import lombok.RequiredArgsConstructor;


@Repository
@RequiredArgsConstructor
public class AuthDao {

	private final SqlSessionTemplate session;

	public User findUserByUserIdString(String userId) {
	    return session.selectOne(
	        "auth.findUserByUserIdString",
	        userId
	    );
	}

	public void insertUser(User user) {
		session.insert("auth.insertUser",user);
	}
	public void insertCred(UserCredential cred) {
		session.insert("auth.insertCred",cred);
	}
	public void insertUserRole(UserAuthority auth) {
		session.insert("auth.insertUserRole",auth);
	}

	public User findUserByUserId(Long userId) {
		return session.selectOne("auth.findUserByUserId", userId);
	}

	public void insertUserIdentities(UserIdentities userIdentities) {
		session.insert("auth.insertUserIdentities", userIdentities);
	}

	public void updateUserIdentities(UserIdentities userIdentities) {
		session.update("auth.updateUserIdentities" , userIdentities);
	}
	
	public String getKakaoAccessToken(long userId) {
		return session.selectOne("auth.getKakaoAccessToken", userId);
	}

	public User findUserByProvider(Map<String, Object> param) {
		return session.selectOne("auth.findUserByProvider",param);
	}
	public User findUserByUserIdByLogin(String userId) {
	    return session.selectOne("auth.findUserByUserIdByLogin", userId);
	}

	public void insertNormalUser(User user) {
	    session.insert("auth.insertNormalUser", user);
	}
	public void insertOAuthUser(User user) {
	    session.insert("auth.insertOAuthUser", user);
	}
	
	
	

}



