package com.example.menu.community.model.dto;

import lombok.*;
import java.util.List;

public class CommunityDto {

    /* 요청 */
    @Getter @Setter
    public static class Request {
        private Long   postId;
        private String title;
        private String content;
        private Long   userNo;
        private String type;
    }

    /* 게시글 응답 */
    @Getter @Setter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Response {
        private Long   postId;
        private String title;
        private String content;
        private Long   userNo;
        private String username;
        private String createdAt;
        private int    viewCount;
        private int    commentCount;
        private int    likeCount;
        private String imageUrl;
        private String type;

        private List<ImgResponse>     images;
        private List<CommentResponse> comments;
    }

    /* 이미지 응답 */
    @Getter @Setter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ImgResponse {
        private Long   imgNo;
        private Long   postId;
        private String originName;
        private String renameName;
        private String imgPath;
        private int    imgLevel;
    }

    /* 댓글 요청 */
    @Getter @Setter
    public static class CommentRequest {
        private Long   postId;
        private String commentCont;
        private Long   userNo;
    }

    /* 댓글 응답 */
    @Getter @Setter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class CommentResponse {
        private Long   commentId;
        private Long   postId;
        private Long   userNo;
        private String userId;
        private String commentCont;
    }
}