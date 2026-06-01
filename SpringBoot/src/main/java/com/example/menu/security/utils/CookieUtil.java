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
     *
     * @param name          쿠키 이름 (ACCESS_COOKIE / REFERSH_COOKIE / ROLE_COOKIE)
     * @param value         쿠키 값
     * @param maxAge        만료 크기
     *                      - REFERSH_COOKIE : days 단위 (7일)
     *                      - ACCESS_COOKIE / ROLE_COOKIE : minutes 단위 (30분)
     *                      - 0 이면 즉시 만료 (로그아웃)
     * @param requestDomain 요청 도메인 (동적 설정)
     */
    public static ResponseCookie createTokenCookie(
            String name, String value, long maxAge, String requestDomain) {
        boolean isLocal = "localhost".equals(requestDomain);

        // SameSite=None 이면 브라우저가 크로스사이트 XHR 요청에 쿠키를 포함시킵니다.
        // 운영 환경에서는 SameSite=None + Secure(true)가 필요합니다. 로컬 개발에서는 호환성 위해 Lax로 둡니다.
        String sameSite = isLocal ? "Lax" : "None";

        var builder = ResponseCookie.from(name, value)
                // accessToken/refreshToken은 JS에서 읽지 않고 요청 쿠키로만 사용
                .httpOnly(!name.equals(ROLE_COOKIE))
                .secure(!isLocal) // localhost: false / 그 외: true
                .path("/")
                .sameSite(sameSite)
                .maxAge(
                    maxAge == 0
                        ? Duration.ZERO                    // 즉시 만료 (로그아웃)
                        : name.equals(REFERSH_COOKIE)
                            ? Duration.ofDays(maxAge)      // refreshToken: 일(day) 단위
                            : Duration.ofMinutes(maxAge)   // accessToken/roles: 분(minute) 단위
                );

        // 도메인 명시는 로컬 환경에서는 피합니다. (localhost에 domain 속성 설정은 브라우저 차이로 문제가 될 수 있음)
        if (!isLocal) {
            builder = builder.domain(requestDomain);
        }

        return builder.build();
    }

    /**
     * 요청에서 AccessToken 추출
     */
    public static String resolveAccessToken(HttpServletRequest req) {
        if (req.getCookies() == null) {
            return null;
        }
        for (var cookie : req.getCookies()) {
            if (ACCESS_COOKIE.equals(cookie.getName())) {
                return cookie.getValue();
            }
        }
        return null;
    }

    /**
     * 요청 도메인 추출
     */
    public static String resolveRequestDomain(HttpServletRequest req) {
        return req.getServerName(); // "localhost" or "192.168.10.33" or 운영 도메인
    }
}