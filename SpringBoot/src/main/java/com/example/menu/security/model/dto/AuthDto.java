package com.example.menu.security.model.dto;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

public class AuthDto {

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	public static class LoginRequest{
	    private String userId;
	    private String password;
	}
	
	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class AuthResult {
		private String accessToken;
		private String refreshToken;
		private User user;
	}
	
	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class User {
	    private Long id;
	    private String userId;
	    private String email;
	    private String password;
	    private String name;
	    private String profile;
	    private String providerUserId;
	    private List<String> roles;
	    
	    // 🔄 프론트엔드 마이페이지 및 리덕스 동기화를 위한 별명 필드 (DB의 USER_NAME 매핑)
	    private String nickname;
	    
	    // 👑 프론트엔드 게시판 권한 방어(일반 1 / 관리자 2 구분)를 위한 권한 ID
	    private Integer roleId;
	}
	
	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class UserCredential {
		private Long userId;
		private String password;
	}
	
	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class UserAuthority {
		private Long userId;
		private List<String> roles;
	}
	
	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class UserIdentities {
		private Long id;
		private Long userId;
		private String accessToken;
		private String provider;
		private String providerUserId;
	}
	
	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class SignupRequest {
	    private String userId;
	    private String email;
	    private String name;
	    private String password;
	}
}