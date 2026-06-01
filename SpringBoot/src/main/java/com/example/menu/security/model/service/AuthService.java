package com.example.menu.security.model.service;

import java.util.List;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.menu.security.exception.DuplicateFieldException;
import com.example.menu.security.model.dao.AuthDao;
import com.example.menu.security.model.dto.AuthDto.AuthResult;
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
    private final PasswordEncoder encoder;
    private final KakaoService service;
    private final JWTProvider jwt;

    // =========================
    // 로그인 존재 여부 확인
    // =========================
    public boolean existsByUserId(String userId) {
        User user = authDao.findUserByUserIdByLogin(userId);
        return user != null;
    }

    // =========================
    // 로그인
    // =========================
    public AuthResult login(String userId, String password) {

        User user = authDao.findUserByUserIdByLogin(userId);

        if (user == null) {
            throw new BadCredentialsException("사용자가 존재하지 않습니다.");
        }

        if (!encoder.matches(password, user.getPassword())) {
            throw new BadCredentialsException("비밀번호가 일치하지 않습니다.");
        }

        // 권한 문자열 정규화 (DB에 'admin' 등으로 저장되어 있을 수 있으므로 ROLE_ 접두사로 통일)
        user.setRoles(normalizeRoles(user.getRoles()));

        String accessToken = jwt.createAccessToken(user.getId(), 30);
        String refreshToken = jwt.createRefreshToken(user.getId(), 7);

        User userNoPassword = User.builder()
                .id(user.getId())
                .userId(user.getUserId())
                .email(user.getEmail())
                .profile(user.getProfile())
                .name(user.getName())
            .roles(user.getRoles())
                .roleId(user.getRoleId())
                .nickname(user.getNickname())
                .phone(user.getPhone())
                .build();

        return AuthResult.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .user(userNoPassword)
                .build();
    }

    // =========================
    // 회원가입
    // =========================
    @Transactional
    public AuthResult signup(SignupRequest req) {

        System.out.println("[SIGNUP REQUEST] userId = " + req.getUserId());

        // 아이디 중복
        if (authDao.existsByUserId(req.getUserId())) {
            throw new DuplicateFieldException(
                    "username",
                    "이미 존재하는 아이디입니다."
            );
        }

        // 전화번호 정리
        String cleanPhone = null;

        if (req.getPhone() != null && !req.getPhone().isBlank()) {
            cleanPhone = req.getPhone().replace("-", "");

            // 전화번호 중복
            if (authDao.existsByPhone(cleanPhone)) {
                throw new DuplicateFieldException(
                        "phone",
                        "이미 등록된 전화번호입니다."
                );
            }
        }

        // 이메일 중복
        if (req.getEmail() != null &&
            !req.getEmail().isBlank() &&
            !req.getEmail().startsWith("@")) {

            if (authDao.existsByEmail(req.getEmail())) {
                throw new DuplicateFieldException(
                        "email",
                        "이미 등록된 이메일입니다."
                );
            }
        }

        User user = User.builder()
                .userId(req.getUserId())
                .email(req.getEmail())
                .name(req.getName())
                .phone(cleanPhone)
                .build();

        authDao.insertNormalUser(user);

        UserCredential cred = UserCredential.builder()
                .userId(user.getId())
                .password(encoder.encode(req.getPassword()))
                .build();

        authDao.insertCred(cred);

        UserAuthority auth = UserAuthority.builder()
                .userId(user.getId())
                .roles(List.of("ROLE_USER"))
                .build();

        authDao.insertUserRole(auth);

        String accessToken = jwt.createAccessToken(user.getId(), 30);
        String refreshToken = jwt.createRefreshToken(user.getId(), 7);

        user = authDao.findUserByUserId(user.getId());
        user.setRoles(normalizeRoles(user.getRoles()));

        return AuthResult.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .user(user)
                .build();
    }

    // =========================
    // 토큰 재발급
    // =========================
    public AuthResult refreshByCookie(String refreshCookie) {

        Long userId = jwt.getUserId(refreshCookie, CookieUtil.REFERSH_COOKIE);

        User user = authDao.findUserByUserId(userId);

        user.setRoles(normalizeRoles(user.getRoles()));

        String accessToken = jwt.createAccessToken(userId, 30);

        return AuthResult.builder()
                .accessToken(accessToken)
                .user(user)
                .build();
    }

    // =========================
    // 사용자 조회
    // =========================
    public User findUserByUserId(Long userId) {
        User user = authDao.findUserByUserId(userId);
        if (user != null) {
            user.setRoles(normalizeRoles(user.getRoles()));
        }

        return user;
    }

    private List<String> normalizeRoles(List<String> roles) {
        if (roles == null) return List.of();

        return roles.stream()
                .filter(r -> r != null && !r.isBlank())
                .map(r -> r.toUpperCase().startsWith("ROLE_") ? r.toUpperCase() : ("ROLE_" + r.toUpperCase()))
                .toList();
    }

    // =========================
    // 카카오 토큰 조회
    // =========================
    public String getKakaoAccessToken(Long userId) {
        return authDao.getKakaoAccessToken(userId);
    }

    // =========================
    // 아이디 찾기
    // =========================
    public String findUserId(String name, String phone, String email) {
        return authDao.findUserId(name, phone, email);
    }

    // =========================
    // 중복확인
    // =========================
    public boolean checkUsername(String userId) {
        return authDao.existsByUserId(userId);
    }

    public boolean checkPhone(String phone) {
        return authDao.existsByPhone(phone);
    }

    public boolean checkEmail(String email) {
        return authDao.existsByEmail(email);
    }

    // =========================
    // 회원 탈퇴
    // =========================
    @Transactional
    public void deleteAccount(Long userId) {

        authDao.deleteUserCredentials(userId);

        authDao.deleteUserIdentities(userId);

        authDao.deleteUserGame(userId);

        authDao.deleteUser(userId);
    }

    // =========================
    // 프로필 수정
    // =========================
    public void updateProfile(
            Long userId,
            String nickname,
            String phone,
            String email
    ) {

        String cleanPhone = phone != null
                ? phone.replace("-", "")
                : null;

        authDao.updateProfile(
                userId,
                nickname,
                cleanPhone,
                email
        );
    }
}