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
	public static class LoginRequest {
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

		// 기존 유지
		private String password;
		private String name;

		// ✅ 추가: 전화번호
		private String phone;

		private String profile;
		private String providerUserId;
		private List<String> roles;

		private String nickname;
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

		// ✅ 추가: 전화번호
		private String phone;

		private String password;
	}
	
	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class UpdateProfileRequest {
	    private String nickname;
	    private String email;
	    private String phone;
	}
}