package com.example.menu.user.controller;

 import java.util.Map;
 import org.springframework.http.ResponseEntity;
 import org.springframework.web.bind.annotation.*;
 import com.example.menu.security.model.dto.AuthDto.User;
 import com.example.menu.security.model.provider.JWTProvider;
 import com.example.menu.security.utils.CookieUtil;
 import com.example.menu.user.model.service.UserService;
 import jakarta.servlet.http.HttpServletRequest;
 import lombok.RequiredArgsConstructor;

 @RestController
 @RequiredArgsConstructor
 @RequestMapping("/user")
 public class UserController {

   private final UserService userService;
   private final JWTProvider jwt;

   // 프로필 수정
   @PutMapping("/profile")
   public ResponseEntity<User> updateProfile(
       @RequestBody Map<String, String> body,
       HttpServletRequest request) {
     String accessToken = CookieUtil.resolveAccessToken(request);
     Long userId = jwt.getUserId(accessToken, CookieUtil.ACCESS_COOKIE);
     userService.updateProfile(userId, body.get("nickname"));
     return ResponseEntity.ok(userService.findUserById(userId));
   }

   // 비밀번호 변경
   @PutMapping("/password")
   public ResponseEntity<Void> changePassword(
       @RequestBody Map<String, String> body,
       HttpServletRequest request) {
     String accessToken = CookieUtil.resolveAccessToken(request);
     Long userId = jwt.getUserId(accessToken, CookieUtil.ACCESS_COOKIE);
     userService.changePassword(
       userId,
       body.get("currentPassword"),
       body.get("newPassword")
     );
     return ResponseEntity.ok().build();
   }

   // 회원 탈퇴
   @DeleteMapping
   public ResponseEntity<Void> deleteAccount(HttpServletRequest request) {
     String accessToken = CookieUtil.resolveAccessToken(request);
     Long userId = jwt.getUserId(accessToken, CookieUtil.ACCESS_COOKIE);
     userService.deleteUser(userId);
     return ResponseEntity.noContent().build();
   }
 }