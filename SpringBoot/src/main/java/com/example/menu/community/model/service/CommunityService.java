package com.example.menu.community.model.service;

import java.io.IOException;
import java.nio.file.*;
import java.util.*;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.dao.DataIntegrityViolationException; // 🚨 예외 처리를 위해 추가
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.example.menu.community.model.dao.CommunityDao;
import com.example.menu.community.model.dto.CommunityDto;
import com.example.menu.search.model.service.SearchService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CommunityService {

    private final CommunityDao communityDao;
    private final SearchService searchService;

    @Value("${file.upload.path}")
    private String uploadPath;

    @Value("${file.access.path}")
    private String accessPath;

    @PostConstruct
    public void init() {
        uploadPath = Paths.get(uploadPath)
                .toAbsolutePath()
                .toString();

        System.out.println(
                "[CommunityService UPLOAD PATH] "
                        + uploadPath
        );
    }

    /** ── 게시글 생성 (번역 캐시 예외 우회 적용) ── */
    @Transactional
    public void create(
            CommunityDto.Request dto,
            Long userNo,
            MultipartFile image
    ) {
        dto.setUserNo(userNo != null ? userNo : 1L);

        if (communityDao.insertPost(dto) == 0) {
            throw new RuntimeException("게시글 생성 실패");
        }

        if (image != null && !image.isEmpty()) {
            saveImage(dto.getPostId(), image, dto.getType());
        }

        String originalText = dto.getTitle() + " " + dto.getContent();
        
        // 🚨 [핵심 방어막] ORA-00001 무력화 및 트랜잭션 세이프 가드
        try {
            searchService.saveTranslationCache(dto.getPostId(), originalText, "JP", dto.getType());
        } catch (DataIntegrityViolationException e) {
            // 멀티쓰레드/동시성 이슈로 유니크 제약조건 위반 시, 이미 캐시가 생성된 것이므로 스무스하게 로그만 찍고 넘어감
            System.out.println("⚠️ [CommunityService] 번역 캐시 동시성 충돌 방어 완료 (Create 무시 진행)");
        }
    }

    /** ── 이미지 저장 ── */
    private void saveImage(
            Long postId,
            MultipartFile image,
            String type
    ) {
        try {
            String originName = image.getOriginalFilename();
            String renameName = UUID.randomUUID() + "_" + originName;

            Path dir = Paths.get(uploadPath, type);
            Files.createDirectories(dir);

            Path targetPath = dir.resolve(renameName);
            Files.copy(image.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);

            String imgPath = accessPath + type + "/" + renameName;

            CommunityDto.ImgResponse img = CommunityDto.ImgResponse.builder()
                    .postId(postId)
                    .originName(originName)
                    .renameName(renameName)
                    .imgPath(imgPath)
                    .imgLevel(1)
                    .build();

            communityDao.insertPostImg(img);

        } catch (IOException e) {
            throw new RuntimeException("이미지 저장 실패: " + e.getMessage(), e);
        }
    }

    /** ── 게시글 목록 ── */
    public Map<String, Object> getList(
            String type,
            int page,
            int size,
            String sort,
            String keyword,
            String lang
    ) {
        int offset = page * size;

        String orderBy = sort.equals("Top")
                ? "P.LIKE_COUNT DESC"
                : "P.CREATE_DATE DESC";

        List<CommunityDto.Response> list;
        int total;

        if ("jp".equalsIgnoreCase(lang) && keyword != null && !keyword.isBlank()) {
            list = communityDao.selectPostListInJapanese(type, size, offset, orderBy, keyword);
            total = communityDao.countPostInJapanese(type, keyword);
        } else {
            list = communityDao.selectPostList(type, size, offset, orderBy, keyword);
            total = communityDao.countPost(type, keyword);
        }

        Map<String, Object> result = new HashMap<>();
        result.put("content", list);
        result.put("totalElements", total);
        result.put("totalPages", (int) Math.ceil((double) total / size));
        result.put("currentPage", page);

        return result;
    }

    /** ── 게시글 상세 조회 ── */
    @Transactional
    public CommunityDto.Response getOne(Long postId) {
        communityDao.increaseViewCount(postId);

        CommunityDto.Response post = communityDao.selectPostById(postId);
        if (post == null) {
            throw new RuntimeException("게시글을 찾을 수 없습니다.");
        }

        post.setImages(communityDao.selectImgByPostId(postId));
        post.setComments(communityDao.selectCommentByPostId(postId));

        return post;
    }

    /** ── 좋아요 ── */
    public void like(Long postId) {
        if (communityDao.increaseLikeCount(postId) == 0) {
            throw new RuntimeException("좋아요 실패");
        }
    }

    /** ── 게시글 수정 (번역 캐시 예외 우회 적용) ── */
    @Transactional
    public void update(
            Long postId,
            CommunityDto.Request dto,
            MultipartFile image,
            Long currentUserNo,
            String currentRole
    ) {
        CommunityDto.Response post = communityDao.selectPostById(postId);
        if (post == null) throw new RuntimeException("게시글 없음");

        boolean isAdmin = "ROLE_ADMIN".equals(currentRole);
        boolean isOwner = post.getUserNo().equals(currentUserNo);

        // 뉴스는 ADMIN만 수정 가능
        if ("news".equals(post.getType()) && !isAdmin) {
            throw new AccessDeniedException("뉴스는 관리자만 수정할 수 있습니다.");
        }

        // 커뮤니티는 본인 또는 ADMIN만 수정 가능
        if (!isAdmin && !isOwner) {
            throw new AccessDeniedException("본인의 게시글만 수정할 수 있습니다.");
        }

        if (communityDao.updatePost(postId, dto) == 0) {
            throw new RuntimeException("수정 실패");
        }

        if (image != null && !image.isEmpty()) {
            communityDao.deleteImgByPostId(postId);
            saveImage(postId, image, dto.getType());
        }

        String originalText = dto.getTitle() + " " + dto.getContent();

        // 🚨 [핵심 방어막] 수정 시 동시성 충돌 우회
        try {
            searchService.saveTranslationCache(postId, originalText, "JP", dto.getType());
        } catch (DataIntegrityViolationException e) {
            System.out.println("⚠️ [CommunityService] 번역 캐시 동시성 충돌 방어 완료 (Update 무시 진행)");
        }
    }

    /** ── 게시글 삭제 ── */
    @Transactional
    public void delete(
            Long postId,
            Long currentUserNo,
            String currentRole
    ) {
        CommunityDto.Response post = communityDao.selectPostById(postId);
        if (post == null) throw new RuntimeException("게시글 없음");

        boolean isAdmin = "ROLE_ADMIN".equals(currentRole);
        boolean isOwner = post.getUserNo().equals(currentUserNo);

        // 뉴스는 ADMIN만 삭제 가능
        if ("news".equals(post.getType()) && !isAdmin) {
            throw new AccessDeniedException("뉴스는 관리자만 삭제할 수 있습니다.");
        }

        // 커뮤니티는 본인 또는 ADMIN만 삭제 가능
        if (!isAdmin && !isOwner) {
            throw new AccessDeniedException("본인의 게시글만 삭제할 수 있습니다.");
        }

        List<CommunityDto.ImgResponse> images = communityDao.selectImgByPostId(postId);

        communityDao.deleteCommentByPostId(postId);
        communityDao.deleteImgByPostId(postId);

        if (communityDao.deletePost(postId) == 0) {
            throw new RuntimeException("삭제 실패");
        }

        for (CommunityDto.ImgResponse img : images) {
            Path filePath = Paths.get(uploadPath, post.getType(), img.getRenameName());
            try {
                Files.deleteIfExists(filePath);
            } catch (IOException e) {
                System.err.println("파일 삭제 실패: " + filePath + " - " + e.getMessage());
            }
        }
    }

    /** ── 댓글 조회 ── */
    public List<CommunityDto.CommentResponse> getComments(Long postId) {
        return communityDao.selectCommentByPostId(postId);
    }

    /** ── 댓글 작성 ── */
    public void createComment(
            CommunityDto.CommentRequest dto,
            Long userNo
    ) {
        dto.setUserNo(userNo != null ? userNo : 1L);

        if (communityDao.insertComment(dto) == 0) {
            throw new RuntimeException("댓글 작성 실패");
        }
    }

    /** ── 댓글 삭제 ── */
    public void deleteComment(
            Long commentId,
            Long currentUserNo,
            String currentRole
    ) {
        if (communityDao.deleteComment(commentId) == 0) {
            throw new RuntimeException("댓글 삭제 실패");
        }
    }
}