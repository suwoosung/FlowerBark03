package com.example.menu.diary.model.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

public class DiaryDto {

    @Getter
    @Setter
    public static class Request {
        private Long diaryId;
        private Long userNo;
        private String title;
        private String content;
        private String weather;  // ✅ 추가
        private String mood;     // ✅ 추가
    }

    @Getter
    @Setter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Response {
        private Long diaryId;
        private Long userNo;
        private String title;
        private String content;
        private String weather;  // ✅ 추가
        private String mood;     // ✅ 추가
        private String createdAt;
        private String updatedAt;
    }
}