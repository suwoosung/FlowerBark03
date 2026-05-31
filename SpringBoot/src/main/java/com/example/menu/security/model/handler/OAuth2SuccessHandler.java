package com.example.menu.security.model.handler;

import java.io.IOException;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.web.util.UriComponentsBuilder;

import com.example.menu.security.model.dto.CustomOAuth2User;
import com.example.menu.security.model.provider.JWTProvider;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Component
@Slf4j
@RequiredArgsConstructor
public class OAuth2SuccessHandler implements AuthenticationSuccessHandler {

    private final JWTProvider jwt;

    @Value("${frontend.url:http://localhost:3000}")
    private String frontendUrl;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response,
            Authentication authentication) throws IOException, ServletException {

        CustomOAuth2User oauthUser = (CustomOAuth2User) authentication.getPrincipal();
        Long id = oauthUser.getUserId();

        // 토큰 생성
        String accessToken = jwt.createAccessToken(id, 30);
        String refreshToken = jwt.createRefreshToken(id, 7);
        String roles = oauthUser.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.joining("|"));

        // 쿠키 대신 URL 파라미터로 토큰 전달 (cross-port 쿠키 문제 해결)
        String redirect = UriComponentsBuilder
                .fromUriString(frontendUrl + "/oauth2/success")
                .queryParam("accessToken", accessToken)
                .queryParam("refreshToken", refreshToken)
                .queryParam("roles", roles)
                .build()
                .toUriString();

        log.info("OAuth2 Success: Redirecting to {}", redirect);
        response.sendRedirect(redirect);
    }
}