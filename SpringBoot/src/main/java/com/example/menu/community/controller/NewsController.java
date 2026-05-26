package com.example.menu.community.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.example.menu.community.model.dto.CommunityDto;
import com.example.menu.community.model.service.CommunityService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/news")
public class NewsController {

    private final CommunityService communityService;

    /** 생성 — ADMIN만 가능 (SecurityConfig에서 1차 차단, 여기서 2차 확인) */
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> create(
            @RequestParam("title") String title,
            @RequestParam("content") String content,
            @RequestParam(value = "image", required = false) MultipartFile image,
            Authentication authentication
    ) {
        CommunityDto.Request dto = new CommunityDto.Request();
        dto.setTitle(title);
        dto.setContent(content);
        dto.setType("news");

        Long userNo = (Long) authentication.getPrincipal();
        communityService.create(dto, userNo, image);

        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    /** 목록 */
    @GetMapping
    public ResponseEntity<Map<String, Object>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "Latest") String sort,
            @RequestParam(defaultValue = "") String keyword,
            @RequestParam(defaultValue = "ko") String lang
    ) {
        return ResponseEntity.ok(
                communityService.getList("news", page, size, sort, keyword, lang)
        );
    }

    /** 상세 */
    @GetMapping("/{id}")
    public ResponseEntity<CommunityDto.Response> detail(@PathVariable Long id) {
        return ResponseEntity.ok(communityService.getOne(id));
    }

    /** 수정 — ADMIN만 가능 */
    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> update(
            @PathVariable Long id,
            @RequestParam("title") String title,
            @RequestParam("content") String content,
            @RequestParam(value = "image", required = false) MultipartFile image,
            Authentication authentication  // ✅ 추가
    ) {
        CommunityDto.Request dto = new CommunityDto.Request();
        dto.setTitle(title);
        dto.setContent(content);
        dto.setType("news");

        Long userNo = (Long) authentication.getPrincipal();
        String role = authentication.getAuthorities().iterator().next().getAuthority();

        communityService.update(id, dto, image, userNo, role);  // ✅ 인자 추가

        return ResponseEntity.ok().build();
    }

    /** 삭제 — ADMIN만 가능 */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(
            @PathVariable Long id,
            Authentication authentication  // ✅ 추가
    ) {
        Long userNo = (Long) authentication.getPrincipal();
        String role = authentication.getAuthorities().iterator().next().getAuthority();

        communityService.delete(id, userNo, role);  // ✅ 인자 추가

        return ResponseEntity.noContent().build();
    }

    /** 좋아요 */
    @PostMapping("/{id}/like")
    public ResponseEntity<?> like(@PathVariable Long id) {
        communityService.like(id);
        return ResponseEntity.ok().build();
    }

    /** 댓글 조회 */
    @GetMapping("/{id}/comments")
    public ResponseEntity<List<CommunityDto.CommentResponse>> getComments(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(communityService.getComments(id));
    }

    /** 댓글 생성 */
    @PostMapping("/{id}/comments")
    public ResponseEntity<?> createComment(
            @PathVariable Long id,
            @RequestBody CommunityDto.CommentRequest dto,
            Authentication authentication
    ) {
        dto.setPostId(id);
        Long userNo = (Long) authentication.getPrincipal();
        communityService.createComment(dto, userNo);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    /** 댓글 삭제 */
    @DeleteMapping("/comments/{commentId}")
    public ResponseEntity<?> deleteComment(
            @PathVariable Long commentId,
            Authentication authentication  // ✅ 추가
    ) {
        Long userNo = (Long) authentication.getPrincipal();
        String role = authentication.getAuthorities().iterator().next().getAuthority();

        communityService.deleteComment(commentId, userNo, role);  // ✅ 인자 추가

        return ResponseEntity.noContent().build();
    }
}