package com.example.menu.admin.model.dto;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

public class AdminDto {

    @Getter
    @Setter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Stats {
        private int totalUsers;
        private int totalPosts;
        private int totalDiaries;
        private int totalInquiries;
        private int todayVisitors;
    }

    @Getter
    @Setter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UserResponse {
        private Long userNo;
        private String userId;
        private String username;
        private String email;
        private String createdAt;
        private String status;
        private Integer roleId;
        private String roleName;
    }

    @Getter
    @Setter
    public static class RoleUpdateRequest {
        private Integer roleId;
    }

    @Getter
    @Setter
    public static class StatusUpdateRequest {
        private String status;
    }

    @Getter
    @Setter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PostResponse {
        private Long postId;
        private String title;
        private String content;
        private Long userNo;
        private String username;
        private String createdAt;
        private String type;
        private int viewCount;
        private int likeCount;
        private int commentCount;
    }

    @Getter
    @Setter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PageResponse<T> {
        private List<T> content;
        private int totalElements;
        private int totalPages;
        private int currentPage;
    }
}
