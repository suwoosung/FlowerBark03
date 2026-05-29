package com.example.menu.user.model.service;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.http.HttpStatus;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.example.menu.security.model.dao.AuthDao;
import com.example.menu.security.model.dto.AuthDto.User;
import com.example.menu.user.mapper.UserMapper;

@Service
public class UserService {

    private final AuthDao authDao;
    private final UserMapper userMapper;
    private final PasswordEncoder encoder;
    private final JavaMailSender gmailSender;
    private final JavaMailSender naverSender;

    public UserService(
        AuthDao authDao,
        UserMapper userMapper,
        PasswordEncoder encoder,
        @Qualifier("gmailMailSender") JavaMailSender gmailSender,
        @Qualifier("naverMailSender") JavaMailSender naverSender
    ) {
        this.authDao = authDao;
        this.userMapper = userMapper;
        this.encoder = encoder;
        this.gmailSender = gmailSender;
        this.naverSender = naverSender;
    }

    @Transactional
    public void updateProfile(Long userId, String nickname) {
        userMapper.updateNickname(userId, nickname);
    }

    public User findUserById(Long userId) {
        return authDao.findUserByUserId(userId);
    }

    @Transactional
    public void deleteUser(Long userId) {
        userMapper.deleteUser(userId);
    }

    @Transactional
    public void changePassword(Long userId, String currentPw, String newPw) {
        String stored = userMapper.findPasswordByUserId(userId);
        if (stored == null)
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "비밀번호 정보를 찾을 수 없습니다.");
        if (!encoder.matches(currentPw, stored))
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "현재 비밀번호가 일치하지 않습니다.");
        userMapper.updatePassword(userId, encoder.encode(newPw));
    }

    @Transactional
    public void findPassword(String name, String username,
                             String email, String phone, String method) {

        Long userId = userMapper.findUserNoByNameAndUsername(name, username);
        if (userId == null)
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "일치하는 회원 정보가 없습니다.");

        if ("email".equals(method)) {
            Long emailUserId = userMapper.findUserNoByEmail(email);
            if (!userId.equals(emailUserId))
                throw new ResponseStatusException(HttpStatus.NOT_FOUND, "이메일 정보가 일치하지 않습니다.");
        } else {
            String normalizedPhone = phone != null ? phone.replaceAll("-", "") : null;
            Long phoneUserId = userMapper.findUserNoByPhone(normalizedPhone);
            if (!userId.equals(phoneUserId))
                throw new ResponseStatusException(HttpStatus.NOT_FOUND, "전화번호 정보가 일치하지 않습니다.");
        }

        String tempPassword = generateTempPassword();
        userMapper.updatePassword(userId, encoder.encode(tempPassword));

        if ("email".equals(method)) {
            sendEmailViaGmail(email, tempPassword);
        } else {
            String userEmail = userMapper.findEmailByUserId(userId);
            sendEmailViaNaver(userEmail, tempPassword);
        }
    }

    private String generateTempPassword() {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        StringBuilder sb = new StringBuilder();
        java.util.Random random = new java.util.Random();
        for (int i = 0; i < 8; i++)
            sb.append(chars.charAt(random.nextInt(chars.length())));
        return sb.toString();
    }

    private void sendEmailViaGmail(String to, String tempPassword) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("gwj9870@gmail.com");
        message.setTo(to);
        message.setSubject("[꽃멍이] 임시 비밀번호 안내");
        message.setText(
            "안녕하세요.\n\n" +
            "임시 비밀번호: " + tempPassword + "\n\n" +
            "로그인 후 반드시 비밀번호를 변경해 주세요."
        );
        gmailSender.send(message);
    }

    private void sendEmailViaNaver(String to, String tempPassword) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("gwj030966@naver.com");
        message.setTo(to);
        message.setSubject("[꽃멍이] 임시 비밀번호 안내");
        message.setText(
            "안녕하세요.\n\n" +
            "임시 비밀번호: " + tempPassword + "\n\n" +
            "로그인 후 반드시 비밀번호를 변경해 주세요."
        );
        naverSender.send(message);
    }
}