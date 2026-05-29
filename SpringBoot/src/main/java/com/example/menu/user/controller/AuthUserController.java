package com.example.menu.user.controller;

import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.menu.user.model.service.UserService;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/auth")
public class AuthUserController {

    private final UserService userService;

    @PostMapping("/find-password")
    public ResponseEntity<Void> findPassword(@RequestBody Map<String, String> body) {
        userService.findPassword(
            body.get("name"),
            body.get("username"),
            body.get("email"),
            body.get("phone"),
            body.get("method")
        );
        return ResponseEntity.ok().build();
    }
}