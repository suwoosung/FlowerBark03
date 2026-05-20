package com.example.menu.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod; // 💡 HTTP Method 제한을 위해 추가 필수!
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.example.menu.security.filter.JWTAutenticationFilter;
import com.example.menu.security.model.handler.OAuth2SuccessHandler;
import com.example.menu.security.model.service.OAuth2Service;

import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;

@Configuration
@RequiredArgsConstructor
@EnableWebSecurity
public class SecurityConfig {
	@Bean
	public SecurityFilterChain filterChain(
			HttpSecurity http ,
			JWTAutenticationFilter jwtFilter,
			OAuth2Service service,
			OAuth2SuccessHandler handler
			) throws Exception {
		http
			.cors(cors -> cors.configurationSource(corsConfigurationSource()))
			.csrf(csrf -> csrf.disable())
			.exceptionHandling(e-> e.authenticationEntryPoint((req, res, ex)-> {
				// 인증실패시 401에러
				res.sendError(HttpServletResponse.SC_UNAUTHORIZED,"UNAUTHORIZED");
			})
			.accessDeniedHandler((req, res, ex) -> {
				// 인가실패시 403에러
				res.sendError(HttpServletResponse.SC_FORBIDDEN,"FORBIDDEN");
			}))
			.sessionManagement( management -> 
				management.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
			//. oauth2인증설정
			.oauth2Login( oauth -> oauth
					.userInfoEndpoint( u -> u.userService(service))
					.successHandler(handler)
					.failureHandler((req, res, ex) -> {
						res.sendRedirect("http://localhost:3000/login");
					})
					)
			.authorizeHttpRequests( auth ->
					auth
					// 1) 로그인 없이 무조건 전방 통과 허용할 API 구역
					.requestMatchers("/auth/login","/auth/signup","/auth/logout","/auth/refresh").permitAll()
					.requestMatchers("/oauth2/**","/login**","/error").permitAll()
					.requestMatchers("/translate/**").permitAll()
					.requestMatchers("/uploads/**", "/api/uploads/**").permitAll()
					
					// 2) 🔐 핵심 수정: 뉴스 및 커뮤니티는 오직 "GET(조회)" 요청만 비회원 허용!
					// POST(등록), PUT(수정), DELETE(삭제) 요청은 이 조건을 건너뛰고 하단의 authenticated()로 내려갑니다.
					.requestMatchers(HttpMethod.GET, "/news/**").permitAll()
					.requestMatchers(HttpMethod.GET, "/community/**").permitAll()
					
					// 3) 그 외의 모든 요청 및 경로(생성, 수정, 삭제 포함)는 로그인(인증) 필수
					.requestMatchers("/**").authenticated()
			);
		http.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);		
		
		return http.build();	
	}
	
	// CORS설정정보를 가진 빈객체
	public CorsConfigurationSource corsConfigurationSource() {
		CorsConfiguration config = new CorsConfiguration();
		
		// 허용 Origin설정
		config.setAllowedOrigins(List.of(
				"http://localhost:3000",
				"http://127.0.0.1:3000",
				"http://192.168.10.33:3000"
		));
		
		// 허용 메서드 설정
		config.setAllowedMethods(List.of("GET","POST","PUT","PATCH","DELETE","OPTIONS"));
		// 허용 헤더설정
		config.setAllowedHeaders(List.of("*"));
		config.setExposedHeaders(List.of("Location"));
		config.setAllowCredentials(true);//세션,쿠키 허용설정
		config.setMaxAge(3600L);
		
		UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
		source.registerCorsConfiguration("/**", config);
		
		return source;
	}
	
	
	@Bean
	public PasswordEncoder passwordEncoder() {
		PasswordEncoder encoder = new BCryptPasswordEncoder();
		return encoder;
	}
	
}