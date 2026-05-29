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

	public String findUserId(String name, String phone, String email) {
	    return session.selectOne(
	        "auth.findUserId",
	        Map.of(
	            "name", name,
	            "phone", phone,
	            "email", email
	        )
	    );
	}
	
	public boolean existsByUserId(String userId) {
	    return session.selectOne("auth.existsByUserId", userId);
	}

	public boolean existsByPhone(String phone) {
	    return session.selectOne("auth.existsByPhone", phone);
	}

	public boolean existsByEmail(String email) {
	    return session.selectOne("auth.existsByEmail", email);
	}
	
	public void deleteUserCredentials(Long userId) {
	    session.delete("auth.deleteUserCredentials", userId);
	}

	public void deleteUserIdentities(Long userId) {
	    session.delete("auth.deleteUserIdentities", userId);
	}

	public void deleteUserGame(Long userId) {
	    session.delete("auth.deleteUserGame", userId);
	}

	public void deleteUser(Long userId) {
	    session.delete("auth.deleteUser", userId);
	}
	
	public void updateProfile(Long userId, String nickname, String phone, String email) {
	    session.update("auth.updateProfile",
	        Map.of("userId", userId, "nickname", nickname, "phone", phone, "email", email)
	    );
	}
	
}



