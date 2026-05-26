package com.example.menu.security.model.service;

import java.util.List;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.menu.security.model.dao.AuthDao;
import com.example.menu.security.model.dto.AuthDto.AuthResult;
import com.example.menu.security.model.dto.AuthDto.LoginRequest;
import com.example.menu.security.model.dto.AuthDto.SignupRequest;
import com.example.menu.security.model.dto.AuthDto.User;
import com.example.menu.security.model.dto.AuthDto.UserAuthority;
import com.example.menu.security.model.dto.AuthDto.UserCredential;
import com.example.menu.security.model.provider.JWTProvider;
import com.example.menu.security.utils.CookieUtil;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {
	
	private final AuthDao authDao;
	private final PasswordEncoder encoder; // bean객체 securityConfig에만들기
	private final KakaoService service;
	private final JWTProvider jwt;
	
	
	public boolean existsByUserId(String userId) {

		User user = authDao.findUserByUserIdByLogin(userId);

	    return user != null;
	}


	public AuthResult login(String userId, String password) {
		// 1. 사용자 정보 조회
		User user = authDao.findUserByUserIdByLogin(userId);
		
		if(!encoder.matches(password, user.getPassword())) {
			throw new BadCredentialsException("비밀번호가 일치하지 않습니다.");
		}
		
		// 2) 토큰발급
		String accessToken = jwt.createAccessToken(user.getId() , 30);
		String refreshToken = jwt.createRefreshToken(user.getId(), 7);
		
		User userNoPassword = User.builder()
		        .id(user.getId())
		        .userId(user.getUserId())
		        .email(user.getEmail())
		        .profile(user.getProfile())
		        .name(user.getName())
		        .roles(user.getRoles())
		        .roleId(user.getRoleId())  // ✅ 추가
	            .nickname(user.getNickname())  // ✅ 추가
		        .build();
		
		return AuthResult.builder()
				.accessToken(accessToken)
				.refreshToken(refreshToken)
				.user(userNoPassword)
				.build();
	}

	@Transactional
	public AuthResult signup(SignupRequest req) {
		 System.out.println("[SIGNUP REQUEST] userId = " + req.getUserId());
		

	    String userId = req.getUserId();

	    String email = req.getEmail();

	    String name = req.getName();

	    String password = req.getPassword();

	    User user = User.builder()
	            .userId(userId)
	            .email(email)
	            .name(name)
	            .build();

	    authDao.insertNormalUser(user);

	    UserCredential cred = UserCredential.builder()
	            .userId(user.getId())
	            .password(encoder.encode(password))
	            .build();

	    authDao.insertCred(cred);

	    UserAuthority auth = UserAuthority.builder()
	            .userId(user.getId())
	            .roles(List.of("ROLE_USER"))
	            .build();

	    authDao.insertUserRole(auth);

	    String accessToken =
	            jwt.createAccessToken(user.getId(), 30);

	    String refreshToken =
	            jwt.createRefreshToken(user.getId(), 7);

	    user = authDao.findUserByUserId(user.getId());
	    

	    return AuthResult.builder()
	            .accessToken(accessToken)
	            .refreshToken(refreshToken)
	            .user(user)
	            .build();
	}


	public AuthResult refreshByCookie(String refreshCookie) {
		Long userId = jwt.getUserId(refreshCookie, CookieUtil.REFERSH_COOKIE);
		User user = authDao.findUserByUserId(userId);
		
		String accessToken = jwt.createAccessToken(userId, 30);
		
		return AuthResult.builder()
				.accessToken(accessToken)
				.user(user)
				.build();
	}

	public User findUserByUserId(Long userId) {
		return authDao.findUserByUserId(userId);
	}


	public String getKakaoAccessToken(Long userId) {
		return authDao.getKakaoAccessToken(userId);
	}

}









