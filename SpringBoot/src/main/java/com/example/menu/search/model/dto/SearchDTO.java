package com.example.menu.search.model.dto;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SearchDTO {

    /**
     * 데이터 출처 구분 (예: "COMMUNITY", "DIARY", "NOTICE" 등)
     */
    private String type;

    /**
     * 각 테이블의 기본키 ID (POST_ID, DIARY_ID 등)
     */
    private int id;

    /**
     * 검색된 게시글 또는 일기의 제목
     */
    private String title;

    /**
     * 검색된 게시글 또는 일기의 본문 내용
     */
    private String content;

    /**
     * 작성일자 (오라클 TIMESTAMP / DATE 매핑)
     */
    private LocalDateTime createDate;

    /**
     * 작성자 회원 번호 (USER_NO)
     */
    private Integer userNo;

    /**
     * 작성자 닉네임 (화면 노출용 - 필요 시 사용)
     */
    private String userName;

    /**
     * 대표 이미지 경로 (ERD 내 POST_IMG 등과 조인 시 활용)
     */
    private String thumbPath;
}