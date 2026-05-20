package com.example.menu.admin.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.menu.admin.model.dto.AdminDto;
import com.example.menu.admin.model.service.AdminService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/admin")
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/stats")
    public ResponseEntity<AdminDto.Stats> getStats() {
        return ResponseEntity.ok(adminService.getStats());
    }

    @GetMapping("/users")
    public ResponseEntity<AdminDto.PageResponse<AdminDto.UserResponse>> getUsers(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "") String keyword
    ) {
        return ResponseEntity.ok(adminService.getUsers(page, size, keyword));
    }

    @PatchMapping("/users/{userNo}/role")
    public ResponseEntity<Void> updateUserRole(
            @PathVariable Long userNo,
            @RequestBody AdminDto.RoleUpdateRequest request,
            Authentication authentication
    ) {
        Long adminUserNo = (Long) authentication.getPrincipal();
        adminService.updateUserRole(userNo, request.getRoleId(), adminUserNo);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/users/{userNo}/status")
    public ResponseEntity<Void> updateUserStatus(
            @PathVariable Long userNo,
            @RequestBody AdminDto.StatusUpdateRequest request,
            Authentication authentication
    ) {
        Long adminUserNo = (Long) authentication.getPrincipal();
        adminService.updateUserStatus(userNo, request.getStatus(), adminUserNo);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/posts")
    public ResponseEntity<AdminDto.PageResponse<AdminDto.PostResponse>> getPosts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "") String keyword
    ) {
        return ResponseEntity.ok(adminService.getPosts(page, size, keyword));
    }

    @DeleteMapping("/posts/{postId}")
    public ResponseEntity<Void> deletePost(@PathVariable Long postId) {
        adminService.deletePost(postId);
        return ResponseEntity.noContent().build();
    }
}
