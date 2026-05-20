 package com.example.menu.user.model.service;

  import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.example.menu.security.model.dao.AuthDao;
import com.example.menu.security.model.dto.AuthDto.User;
import com.example.menu.user.mapper.UserMapper;

import lombok.RequiredArgsConstructor;

 @Service
 @RequiredArgsConstructor
 public class UserService {

   private final AuthDao authDao;
   private final UserMapper userMapper;
   private final PasswordEncoder encoder;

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
      throw new ResponseStatusException(
          HttpStatus.BAD_REQUEST, "비밀번호 정보를 찾을 수 없습니다.");

    if (!encoder.matches(currentPw, stored))
      throw new ResponseStatusException(
          HttpStatus.BAD_REQUEST, "현재 비밀번호가 일치하지 않습니다.");

    userMapper.updatePassword(userId, encoder.encode(newPw));
  }
 }