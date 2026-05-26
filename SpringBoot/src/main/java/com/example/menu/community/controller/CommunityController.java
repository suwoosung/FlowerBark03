package com.example.menu.community.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.menu.community.model.dto.CommunityDto;
import com.example.menu.community.model.service.CommunityService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/community")
public class CommunityController {

    private final CommunityService communityService;

    /** 생성 */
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
        dto.setType("community");

        Long userNo = (Long) authentication.getPrincipal();
        communityService.create(dto, userNo, image);

        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    /** 목록 */
    @GetMapping
    public ResponseEntity<Map<String, Object>> getList(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "Latest") String sort,
            @RequestParam(defaultValue = "") String keyword,
            @RequestParam(defaultValue = "ko") String lang
    ) {
        return ResponseEntity.ok(
                communityService.getList("community", page, size, sort, keyword, lang)
        );
    }

    /** 상세 */
    @GetMapping("/{id}")
    public ResponseEntity<CommunityDto.Response> getOne(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(communityService.getOne(id));
    }

    /** 수정 */
    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> update(
            @PathVariable Long id,
            @RequestParam("title") String title,
            @RequestParam("content") String content,
            @RequestParam(value = "image", required = false) MultipartFile image,
            Authentication authentication
    ) {
        CommunityDto.Request dto = new CommunityDto.Request();
        dto.setTitle(title);
        dto.setContent(content);
        dto.setType("community");

        Long userNo = (Long) authentication.getPrincipal();
        String role = authentication.getAuthorities().iterator().next().getAuthority();

        communityService.update(id, dto, image, userNo, role);

        return ResponseEntity.ok().build();
    }

    /** 삭제 */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(
            @PathVariable Long id,
            Authentication authentication
    ) {
        Long userNo = (Long) authentication.getPrincipal();
        String role = authentication.getAuthorities().iterator().next().getAuthority();

        communityService.delete(id, userNo, role);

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

    /** 댓글 작성 */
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
            Authentication authentication
    ) {
        Long userNo = (Long) authentication.getPrincipal();
        String role = authentication.getAuthorities().iterator().next().getAuthority();

        communityService.deleteComment(commentId, userNo, role);

        return ResponseEntity.noContent().build();
    }
}