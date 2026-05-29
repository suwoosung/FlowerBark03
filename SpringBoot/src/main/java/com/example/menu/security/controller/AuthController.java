package com.example.menu.security.controller;

import static com.example.menu.security.utils.CookieUtil.ACCESS_COOKIE;
import static com.example.menu.security.utils.CookieUtil.REFERSH_COOKIE;
import static com.example.menu.security.utils.CookieUtil.ROLE_COOKIE;
import static com.example.menu.security.utils.CookieUtil.createTokenCookie;

import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.menu.security.model.dto.AuthDto.AuthResult;
import com.example.menu.security.model.dto.AuthDto.LoginRequest;
import com.example.menu.security.model.dto.AuthDto.SignupRequest;
import com.example.menu.security.model.dto.AuthDto.User;
import com.example.menu.security.model.dto.FindIdRequest;
import com.example.menu.security.model.dto.FindIdResponse;
import com.example.menu.security.model.provider.JWTProvider;
import com.example.menu.security.model.service.AuthService;
import com.example.menu.security.model.service.KakaoService;
import com.example.menu.security.utils.CookieUtil;

import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@RestController
@RequiredArgsConstructor
@RequestMapping("/auth")
@Slf4j
public class AuthController {
	
	private final AuthService service;
	private final KakaoService kakaoService;
	private final JWTProvider jwt;
	
	@PostMapping("/login")
	public ResponseEntity<AuthResult> login(@RequestBody LoginRequest req){
		/* 
		 * 로그인 
		 *  - 현재 db에 존재하지 않는 이메일이면 404에러 반환
		 *  - 프런트에서는 응답상태가 404인 경우 회원가입할지, 재로그인할지 처리
		 *  - 이멜은 존재하나 비밀번호가 틀린경우 401상태(미인증)반환 => 재로그인
		 *  - 모두 성공시 유저정보와 JWT토큰 반환
		 * */
		// 1) 사용자가 존재하는지 확인
		boolean exists = service.existsByUserId(req.getUserId());
		
		if(!exists) {
			// 2) 사용자가 존재하지 않는 경우 404상태 반환
			return ResponseEntity.notFound().build();
		}
		// 3) 사용자가 존재한다면 인증처리하고, 인증정보 반환
		try {
			AuthResult result = service.login(req.getUserId(), req.getPassword());
			
			// 인증성공시 accessToken, refreshToken생성하여 클라이언트의 쿠키로 전달.
			return makeResponse(result);
		}catch(BadCredentialsException e) {
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
		}
	}
	
	/*
	 * 자동 회원가입
	 *  */
	@PostMapping("/signup")
	public ResponseEntity<AuthResult> signup(
			@RequestBody SignupRequest req){
		
		System.out.println("[CONTROLLER SIGNUP] userId = " + req.getUserId());
		
		AuthResult result = service.signup(req);
		return makeResponse(result);
	}
	
	
	
	
	private ResponseEntity<AuthResult> makeResponse(AuthResult result){
		// AccessToken을 쿠키에 담아서 전달
		ResponseCookie accessCookie = 
				createTokenCookie(ACCESS_COOKIE, result.getAccessToken(),30);
		ResponseCookie refreshCookie =
				createTokenCookie(REFERSH_COOKIE, result.getRefreshToken(), 7);
		
		String roles = result.getUser().getRoles()
						.stream().collect(Collectors.joining("|"));
		ResponseCookie roleCookie 
			= createTokenCookie(ROLE_COOKIE, roles, 30);
		
		return ResponseEntity
				.ok()
				.header(HttpHeaders.SET_COOKIE, refreshCookie.toString())
				.header(HttpHeaders.SET_COOKIE, accessCookie.toString())
				.header(HttpHeaders.SET_COOKIE, roleCookie.toString())
				.body(result);
	}
	
	@PostMapping("/logout")
	public ResponseEntity<Void> logout(HttpServletRequest req){
		// 클라이언트의 헤더에서 토큰 추출
		String accessToken = CookieUtil.resolveAccessToken(req);
		
		if(accessToken != null) {

			// accessToken 에서 userId 추출
			Long userId = jwt.getUserId(accessToken, ACCESS_COOKIE);

			try {

				// 카카오 로그인 사용자인 경우만 조회
				String kakaoAccessToken = service.getKakaoAccessToken(userId);

				// 카카오 액세스토큰 존재 시 카카오 로그아웃
				if(kakaoAccessToken != null) {

					kakaoService.logout(kakaoAccessToken).subscribe();

					log.info("카카오 로그아웃 완료");
				}

			} catch (Exception e) {

				// 일반 로그인 사용자는 mapper 없을 수 있음
				log.warn("카카오 로그아웃 생략");
			}
		}
		
		// 로그아웃처리(쿠키 만료처리)
		ResponseCookie refresh = createTokenCookie
				(REFERSH_COOKIE, "", 0);
		ResponseCookie access = createTokenCookie
				(ACCESS_COOKIE, "", 0);
		ResponseCookie roles = createTokenCookie
				(ROLE_COOKIE, "", 0);
		return ResponseEntity
				.noContent()
				.header(HttpHeaders.SET_COOKIE, refresh.toString())
				.header(HttpHeaders.SET_COOKIE, access.toString())
				.header(HttpHeaders.SET_COOKIE, roles.toString())
				.build();
	}
	
	// accessToken재발급 url
	@PostMapping("/refresh")
	public ResponseEntity<AuthResult> refresh(
			@CookieValue(name = REFERSH_COOKIE, required = false) 
			String refreshCookie
			){
		if(refreshCookie == null || refreshCookie.isBlank()) {
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
		}
		
		// 쿠키가 있으면 쿠키를 검증하여 새로운 accessToken생성
		AuthResult result = service.refreshByCookie(refreshCookie);
		
		// 새로 발급된 토큰을 쿠키에 담기
		ResponseCookie accessCookie = 
				createTokenCookie(ACCESS_COOKIE, result.getAccessToken(), 30);

		String roles = result.getUser().getRoles().stream()
				.collect(Collectors.joining("|"));
		
		ResponseCookie roleCookie = 
				createTokenCookie(ROLE_COOKIE, roles, 30);
		
		return ResponseEntity.ok()
				.header(HttpHeaders.SET_COOKIE, accessCookie.toString())
				.header(HttpHeaders.SET_COOKIE, roleCookie.toString())
				.body(result);
	}
	
	
	//사용자정보 요청용 api
	@GetMapping("/me")
	public ResponseEntity<User> getUserInfo(HttpServletRequest req){
		// 요청헤더에서 토큰 추출
		String accessToken = CookieUtil.resolveAccessToken(req);
		if(accessToken == null) {
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
		}
		
		// id추출
		Long userId = jwt.getUserId(accessToken, ACCESS_COOKIE);
		
		// 사용자정보 조회
		User user = service.findUserByUserId(userId);
		
		if(user == null) {
			return ResponseEntity.notFound().build();
		}
		
		return ResponseEntity.ok(user);
	}
	
	@PostMapping("/find-id")
	public ResponseEntity<?> findId(@RequestBody FindIdRequest req) {
	    String cleanedPhone = req.getPhone().replaceAll("-", "");
	    
	    // 이 로그를 보고 콘솔에 찍힌 값과 DB 데이터를 1:1로 비교하세요!
	    log.info("### 디버깅: 이름=[{}], 전화번호=[{}], 이메일=[{}]", 
	             req.getName(), cleanedPhone, req.getEmail());

	    String userId = service.findUserId(req.getName(), cleanedPhone, req.getEmail());

	    if (userId == null) {
	        log.error("### [에러] 검색된 결과 없음. 위 정보로 DB에서 쿼리를 다시 날려보세요.");
	        return ResponseEntity.notFound().build(); 
	    }
	    return ResponseEntity.ok(new FindIdResponse(userId));
	}
	
	// 아이디 중복확인
	@GetMapping("/check-username")
	public ResponseEntity<?> checkUsername(@RequestParam String username) {
	    if (service.checkUsername(username)) {
	        return ResponseEntity.status(409).body(Map.of("field", "username"));
	    }
	    return ResponseEntity.ok().build();
	}

	// 전화번호 중복확인
	@GetMapping("/check-phone")
	public ResponseEntity<?> checkPhone(@RequestParam String phone) {
	    if (service.checkPhone(phone)) {
	        return ResponseEntity.status(409).body(Map.of("field", "phone"));
	    }
	    return ResponseEntity.ok().build();
	}

	// 이메일 중복확인
	@GetMapping("/check-email")
	public ResponseEntity<?> checkEmail(@RequestParam String email) {
	    if (service.checkEmail(email)) {
	        return ResponseEntity.status(409).body(Map.of("field", "email"));
	    }
	    return ResponseEntity.ok().build();
	}
	
	@DeleteMapping("/user")
	public ResponseEntity<Void> deleteAccount(HttpServletRequest req) {
	    String accessToken = CookieUtil.resolveAccessToken(req);
	    Long userId = jwt.getUserId(accessToken, ACCESS_COOKIE);

	    service.deleteAccount(userId);

	    // 쿠키 만료 처리
	    ResponseCookie access  = createTokenCookie(ACCESS_COOKIE,  "", 0);
	    ResponseCookie refresh = createTokenCookie(REFERSH_COOKIE, "", 0);
	    ResponseCookie roles   = createTokenCookie(ROLE_COOKIE,    "", 0);

	    return ResponseEntity.noContent()
	        .header(HttpHeaders.SET_COOKIE, access.toString())
	        .header(HttpHeaders.SET_COOKIE, refresh.toString())
	        .header(HttpHeaders.SET_COOKIE, roles.toString())
	        .build();
	}
	
	// 프로필 수정
	@PutMapping("/user/profile")
	public ResponseEntity<?> updateProfile(
	    HttpServletRequest req,
	    @RequestBody Map<String, String> body
	) {
	    String accessToken = CookieUtil.resolveAccessToken(req);
	    if (accessToken == null) {
	        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
	    }

	    Long userId = jwt.getUserId(accessToken, ACCESS_COOKIE);
	    String nickname = body.get("nickname");
	    String phone = body.get("phone");
	    String email = body.get("email");

	    service.updateProfile(userId, nickname, phone, email);

	    return ResponseEntity.ok().build();
	}
	
}






