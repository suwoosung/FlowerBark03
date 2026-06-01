package com.example.menu.config;

import java.util.Arrays;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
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

    @Value("${frontend.url:http://localhost:3000}")
    private String frontendUrl;

    @Value("${frontend.allowed-origins:http://localhost:3000,http://127.0.0.1:3000,http://192.168.10.33:3000}")
    private String frontendAllowedOrigins;

    @Bean
    public SecurityFilterChain filterChain(
            HttpSecurity http,
            JWTAutenticationFilter jwtFilter,
            OAuth2Service service,
            OAuth2SuccessHandler handler
    ) throws Exception {
        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .csrf(csrf -> csrf.disable())
            .exceptionHandling(e -> e
                .authenticationEntryPoint((req, res, ex) ->
                    res.sendError(HttpServletResponse.SC_UNAUTHORIZED, "UNAUTHORIZED"))
                .accessDeniedHandler((req, res, ex) ->
                    res.sendError(HttpServletResponse.SC_FORBIDDEN, "FORBIDDEN"))
            )
            .sessionManagement(management ->
                management.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .oauth2Login(oauth -> oauth
                .userInfoEndpoint(u -> u.userService(service))
                .successHandler(handler)
                .failureHandler((req, res, ex) ->
                    res.sendRedirect(frontendUrl + "/login"))
            )
            .authorizeHttpRequests(auth -> auth
                // 1) 인증 없이 허용 — 인증/OAuth 관련
                .requestMatchers(
                    "/auth/login", "/auth/signup", "/auth/logout", "/auth/refresh", "/auth/find-id",
                    "/auth/find-password",
                    
                    "/auth/check-username",
                    "/auth/check-email",
                    "/auth/check-phone"
                ).permitAll()
                .requestMatchers("/oauth2/**", "/login**", "/error").permitAll()

                // 2) 번역 및 정적 파일 허용
                .requestMatchers("/translate/**").permitAll()
                .requestMatchers("/uploads/**", "/api/uploads/**", "/test/**").permitAll()

                // 3) 뉴스·커뮤니티 GET(조회)만 비회원 허용
                .requestMatchers(HttpMethod.GET, "/news/**", "/api/news/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/community/**", "/api/community/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/search/**", "/api/search/**").permitAll()

                // 4) 뉴스 POST·PUT·DELETE는 ADMIN 전용 ✅ 추가
                .requestMatchers(HttpMethod.POST,   "/news/**", "/api/news/**").hasAuthority("ROLE_ADMIN")
                .requestMatchers(HttpMethod.PUT,    "/news/**", "/api/news/**").hasAuthority("ROLE_ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/news/**", "/api/news/**").hasAuthority("ROLE_ADMIN")

                // 5) 관리자 전용
                .requestMatchers("/admin/**", "/api/admin/**").hasAuthority("ROLE_ADMIN")

                // 6) 그 외 모든 요청은 로그인 필수
                .requestMatchers("/**").authenticated()
            );

        http.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();

        config.setAllowedOrigins(Arrays.stream(frontendAllowedOrigins.split(","))
            .map(String::trim)
            .toList());
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setExposedHeaders(List.of("Location"));
        config.setAllowCredentials(true);
        config.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        return source;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}