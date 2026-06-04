package com.example.menu.security.utils;

import java.time.Duration;

import org.springframework.http.ResponseCookie;

import jakarta.servlet.http.HttpServletRequest;

public class CookieUtil {

    public static final String ACCESS_COOKIE  = "accessToken";
    public static final String REFERSH_COOKIE = "refreshToken";
    public static final String ROLE_COOKIE    = "userRoles";

    /**
     * 토큰 쿠키 생성
     */
    public static ResponseCookie createTokenCookie(
            String name,
            String value,
            long maxAge,
            String requestDomain) {

        boolean isLocal = "localhost".equals(requestDomain);

        String sameSite = isLocal ? "Lax" : "None";

        var builder = ResponseCookie.from(name, value)
                .httpOnly(!name.equals(ROLE_COOKIE))
                .secure(!isLocal)
                .path("/")
                .sameSite(sameSite)
                .maxAge(
                        maxAge == 0
                                ? Duration.ZERO
                                : name.equals(REFERSH_COOKIE)
                                        ? Duration.ofDays(maxAge)
                                        : Duration.ofMinutes(maxAge));

        if (!isLocal) {
            builder = builder.domain(requestDomain);
        }

        return builder.build();
    }

    /**
     * AccessToken 추출
     *
     * 우선순위
     * 1. Authorization 헤더
     * 2. accessToken 쿠키
     */
    public static String resolveAccessToken(HttpServletRequest req) {

        // Authorization 헤더 확인
        String authorization = req.getHeader("Authorization");

        if (authorization != null
                && authorization.startsWith("Bearer ")) {

            return authorization.substring(7);
        }

        // 쿠키 확인
        if (req.getCookies() != null) {

            for (var cookie : req.getCookies()) {

                if (ACCESS_COOKIE.equals(cookie.getName())) {
                    return cookie.getValue();
                }
            }
        }

        return null;
    }

    /**
     * RefreshToken 추출
     */
    public static String resolveRefreshToken(HttpServletRequest req) {

        if (req.getCookies() == null) {
            return null;
        }

        for (var cookie : req.getCookies()) {

            if (REFERSH_COOKIE.equals(cookie.getName())) {
                return cookie.getValue();
            }
        }

        return null;
    }

    /**
     * 요청 도메인 추출
     */
    public static String resolveRequestDomain(HttpServletRequest req) {
        return req.getServerName();
    }
}