package com.example.menu.security.filter;

import java.io.IOException;
import java.util.Objects;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.example.menu.security.model.dao.AuthDao;
import com.example.menu.security.model.dto.AuthDto.User;
import com.example.menu.security.model.provider.JWTProvider;
import com.example.menu.security.utils.CookieUtil;

import io.jsonwebtoken.ExpiredJwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Component
@RequiredArgsConstructor
public class JWTAutenticationFilter extends OncePerRequestFilter {

	private final JWTProvider jwt;
	private final AuthDao dao;

	/**
	 * JWT 인증 필터
	 * * - accessToken 쿠키를 읽어서 인증 처리
	 * - 인증 성공 시 SecurityContextHolder 에 Authentication 저장
	 */
	@Override
	protected void doFilterInternal(
			HttpServletRequest request,
			HttpServletResponse response,
			FilterChain filterChain)
			throws ServletException, IOException {

		// 1) 🔥 추가: 현재 들어온 요청 주소(URI) 확인
		String requestURI = request.getRequestURI();
		String servletPath = request.getServletPath();
		String method = request.getMethod();

		// 2) 🔥 추가: 이미지 업로드 경로는 토큰 검증을 생략하고 바로 다음 필터로 프리패스!
		if (isJwtBypassPath(requestURI, servletPath, method)) {
			log.debug("JWT 검증 통과(Bypass): {}", requestURI);
			filterChain.doFilter(request, response);
			return; // 밑에 있는 쿠키 검사나 토큰 파싱 로직을 타지 않고 여기서 끝냅니다.
		}

		try {

			// 기존 1) 쿠키에서 accessToken 추출
			String token = CookieUtil.resolveAccessToken(request);
			String authHeader = request.getHeader("Authorization");

			String usedToken = null;
			if (token != null && !token.isBlank()) {
				usedToken = token;
			} else if (authHeader != null && authHeader.startsWith("Bearer ")) {
				usedToken = authHeader.substring(7);
				log.debug("Authorization 헤더에서 토큰 사용");
			}

			if (usedToken == null || usedToken.isBlank()) {
				filterChain.doFilter(request, response);
				return;
			}

			log.debug("token : {}", usedToken);

			// 기존 2) 토큰에서 userId 추출
			Long userId = jwt.getUserId(usedToken, CookieUtil.ACCESS_COOKIE);

			log.debug("userId : {}", userId);

			// 기존 3) 사용자 조회
			User user = dao.findUserByUserId(userId);

			// 사용자 없으면 인증 실패 처리
			if (user == null) {
				filterChain.doFilter(request, response);
				return;
			}

			// 기존 4) Authentication 생성
			UsernamePasswordAuthenticationToken authToken =
					new UsernamePasswordAuthenticationToken(
						userId,
						null,
						user.getRoles()
							.stream()
							.filter(Objects::nonNull)
							.map(String::trim)
							.filter(r -> !r.isBlank())
							.map(r -> r.toUpperCase().startsWith("ROLE_") ? r.toUpperCase() : ("ROLE_" + r.toUpperCase()))
							.map(SimpleGrantedAuthority::new)
							.toList()
					);

			// 기존 5) SecurityContext 저장
			SecurityContextHolder
					.getContext()
					.setAuthentication(authToken);

			filterChain.doFilter(request, response);
			return;

		} catch (Exception e) {

			log.error("JWT 인증 실패", e);

		} finally {
			SecurityContextHolder.clearContext();
		}

		filterChain.doFilter(request, response);
	}

	private boolean isJwtBypassPath(String requestURI, String servletPath, String method) {
	    return matchesAny(requestURI, servletPath,
	            "/uploads",
	            "/api/uploads",

	            "/auth/login",
	            "/api/auth/login",

	            "/auth/signup",
	            "/api/auth/signup",

	            "/auth/logout",
	            "/api/auth/logout",

	            "/auth/refresh",
	            "/api/auth/refresh",

	            // ✅ 추가 (아이디/비밀번호 찾기)
	            "/auth/find-id",
	            "/api/auth/find-id",
	            "/auth/find-password",
	            "/api/auth/find-password",

	            "/oauth2",
	            "/api/oauth2",
	            "/login",
	            "/api/login",
	            "/error",
	            "/api/error",
	            "/translate",
	            "/api/translate"
	    )
	    || ("GET".equalsIgnoreCase(method)
	            && matchesAny(requestURI, servletPath,
	                    "/news",
	                    "/api/news",
	                    "/community",
	                    "/api/community"));
	}

	private boolean matchesAny(String requestURI, String servletPath, String... prefixes) {
		for (String prefix : prefixes) {
			if (requestURI.startsWith(prefix) || servletPath.startsWith(prefix)) {
				return true;
			}
		}

		return false;
	}
}
