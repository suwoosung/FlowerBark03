package com.example.menu.admin.model.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.example.menu.admin.model.dao.AdminDao;
import com.example.menu.admin.model.dto.AdminDto;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AdminService {

    private static final int ROLE_USER = 1;
    private static final int ROLE_ADMIN = 2;

    private final AdminDao adminDao;

    public AdminDto.Stats getStats() {
        return AdminDto.Stats.builder()
                .totalUsers(adminDao.countUsers(""))
                .totalPosts(adminDao.countPosts(""))
                .totalDiaries(adminDao.countDiaries())
                .totalInquiries(0)
                .todayVisitors(0)
                .build();
    }

    public AdminDto.PageResponse<AdminDto.UserResponse> getUsers(int page, int size, String keyword) {
        int safePage = Math.max(page, 0);
        int safeSize = normalizeSize(size);
        int offset = safePage * safeSize;
        String safeKeyword = keyword == null ? "" : keyword.trim();

        List<AdminDto.UserResponse> users = adminDao.selectUsers(safeKeyword, safeSize, offset);
        int total = adminDao.countUsers(safeKeyword);

        return page(users, total, safePage, safeSize);
    }

    @Transactional
    public void updateUserRole(Long targetUserNo, Integer roleId, Long adminUserNo) {
        if (roleId == null || (roleId != ROLE_USER && roleId != ROLE_ADMIN)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "지원하지 않는 권한입니다.");
        }

        if (targetUserNo.equals(adminUserNo) && roleId == ROLE_USER) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "자기 자신의 관리자 권한은 해제할 수 없습니다.");
        }

        if (adminDao.updateUserRole(targetUserNo, roleId) == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "사용자를 찾을 수 없습니다.");
        }
    }

    @Transactional
    public void updateUserStatus(Long targetUserNo, String status, Long adminUserNo) {
        String normalizedStatus = normalizeStatus(status);

        if (targetUserNo.equals(adminUserNo) && "BLOCKED".equals(normalizedStatus)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "자기 자신은 차단할 수 없습니다.");
        }

        if (adminDao.updateUserStatus(targetUserNo, normalizedStatus) == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "사용자를 찾을 수 없습니다.");
        }
    }

    public AdminDto.PageResponse<AdminDto.PostResponse> getPosts(int page, int size, String keyword) {
        int safePage = Math.max(page, 0);
        int safeSize = normalizeSize(size);
        int offset = safePage * safeSize;
        String safeKeyword = keyword == null ? "" : keyword.trim();

        List<AdminDto.PostResponse> posts = adminDao.selectPosts(safeKeyword, safeSize, offset);
        int total = adminDao.countPosts(safeKeyword);

        return page(posts, total, safePage, safeSize);
    }

    @Transactional
    public void deletePost(Long postId) {
        adminDao.deleteCommentsByPostId(postId);
        adminDao.deleteImagesByPostId(postId);

        if (adminDao.deletePost(postId) == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "게시글을 찾을 수 없습니다.");
        }
    }

    private int normalizeSize(int size) {
        if (size < 1) {
            return 10;
        }

        return Math.min(size, 50);
    }

    private String normalizeStatus(String status) {
        if ("ACTIVE".equals(status) || "BLOCKED".equals(status)) {
            return status;
        }

        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "지원하지 않는 상태입니다.");
    }

    private <T> AdminDto.PageResponse<T> page(List<T> content, int total, int page, int size) {
        return AdminDto.PageResponse.<T>builder()
                .content(content)
                .totalElements(total)
                .totalPages((int) Math.ceil((double) total / size))
                .currentPage(page)
                .build();
    }
}
