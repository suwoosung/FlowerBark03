package com.example.menu.community.model.service;

import java.io.IOException;
import java.nio.file.*;
import java.util.*;

import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.example.menu.community.model.dao.CommunityDao;
import com.example.menu.community.model.dto.CommunityDto;
import com.example.menu.search.model.service.SearchService;

@Slf4j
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
        uploadPath = Paths.get(uploadPath).toAbsolutePath().toString();
    }

    /* =====================================================
     * CREATE
     * ===================================================== */
    public void create(CommunityDto.Request dto, Long userNo, MultipartFile image) {

        dto.setUserNo(userNo != null ? userNo : 1L);

        insertPostTx(dto);

        if (image != null && !image.isEmpty()) {
            saveImage(dto.getPostId(), image, dto.getType());
        }

        saveTranslationSafe(dto.getPostId(), dto.getTitle() + " " + dto.getContent(), dto.getType());
    }

    @Transactional
    protected void insertPostTx(CommunityDto.Request dto) {
        if (communityDao.insertPost(dto) == 0) {
            throw new RuntimeException("게시글 생성 실패");
        }
    }

    /* =====================================================
     * UPDATE
     * ===================================================== */
    public void update(Long postId,
                       CommunityDto.Request dto,
                       MultipartFile image,
                       Long currentUserNo,
                       String currentRole) {

        updatePostTx(postId, dto, currentUserNo, currentRole);

        if (image != null && !image.isEmpty()) {
            saveImage(postId, image, dto.getType());
        }

        saveTranslationSafe(postId,
                dto.getTitle() + " " + dto.getContent(),
                dto.getType());
    }

    @Transactional
    protected void updatePostTx(Long postId,
                                CommunityDto.Request dto,
                                Long currentUserNo,
                                String currentRole) {

        CommunityDto.Response post = communityDao.selectPostById(postId);
        if (post == null) throw new RuntimeException("게시글 없음");

        boolean isAdmin = "ROLE_ADMIN".equals(currentRole);
        boolean isOwner = post.getUserNo().equals(currentUserNo);

        if ("news".equals(post.getType()) && !isAdmin) {
            throw new AccessDeniedException("뉴스는 관리자만 수정 가능");
        }

        if (!isAdmin && !isOwner) {
            throw new AccessDeniedException("권한 없음");
        }

        if (communityDao.updatePost(postId, dto) == 0) {
            throw new RuntimeException("수정 실패");
        }
    }

    /* =====================================================
     * DELETE
     * ===================================================== */
    @Transactional
    public void delete(Long postId,
                       Long currentUserNo,
                       String currentRole) {

        CommunityDto.Response post = communityDao.selectPostById(postId);
        if (post == null) throw new RuntimeException("게시글 없음");

        boolean isAdmin = "ROLE_ADMIN".equals(currentRole);
        boolean isOwner = post.getUserNo().equals(currentUserNo);

        if ("news".equals(post.getType()) && !isAdmin) {
            throw new AccessDeniedException("뉴스는 관리자만 삭제 가능");
        }

        if (!isAdmin && !isOwner) {
            throw new AccessDeniedException("권한 없음");
        }

        List<CommunityDto.ImgResponse> images =
                communityDao.selectImgByPostId(postId);

        // 자식 테이블 삭제 순서 (FK 의존 역순)
        communityDao.deleteCommentByPostId(postId);          // 1. 댓글
        communityDao.deleteTranslationCacheByPostId(postId); // 2. 번역 캐시
        communityDao.deleteImgByPostId(postId);              // 3. 이미지

        if (communityDao.deletePost(postId) == 0) {          // 4. 게시글
            throw new RuntimeException("삭제 실패");
        }

        // 파일 삭제 (DB 트랜잭션 밖 영향 없음 → 안전 처리)
        for (CommunityDto.ImgResponse img : images) {
            try {
                Path file = Paths.get(uploadPath, post.getType(), img.getRenameName());
                Files.deleteIfExists(file);
            } catch (IOException e) {
                log.error("파일 삭제 실패: {}", e.getMessage());
            }
        }
    }

    /* =====================================================
     * READ
     * ===================================================== */
    public Map<String, Object> getList(String type,
                                       int page,
                                       int size,
                                       String sort,
                                       String keyword,
                                       String lang) {

        int offset = page * size;

        String orderBy = "Top".equals(sort)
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

    @Transactional
    public CommunityDto.Response getOne(Long postId) {

        communityDao.increaseViewCount(postId);

        CommunityDto.Response post = communityDao.selectPostById(postId);
        if (post == null) throw new RuntimeException("게시글 없음");

        post.setImages(communityDao.selectImgByPostId(postId));
        post.setComments(communityDao.selectCommentByPostId(postId));

        return post;
    }

    public void like(Long postId) {
        if (communityDao.increaseLikeCount(postId) == 0) {
            throw new RuntimeException("좋아요 실패");
        }
    }

    /* =====================================================
     * COMMENT
     * ===================================================== */
    public List<CommunityDto.CommentResponse> getComments(Long postId) {
        return communityDao.selectCommentByPostId(postId);
    }

    public void createComment(CommunityDto.CommentRequest dto, Long userNo) {
        dto.setUserNo(userNo != null ? userNo : 1L);

        if (communityDao.insertComment(dto) == 0) {
            throw new RuntimeException("댓글 작성 실패");
        }
    }

    public void deleteComment(Long commentId, Long currentUserNo, String currentRole) {
        if (communityDao.deleteComment(commentId) == 0) {
            throw new RuntimeException("댓글 삭제 실패");
        }
    }

    /* =====================================================
     * TRANSLATION CACHE SAFE
     * ===================================================== */
    private void saveTranslationSafe(Long postId, String text, String type) {
        try {
            log.info("번역 캐시 저장 시도 - postId={}, type={}", postId, type);
            searchService.saveTranslationCache(postId, text, "JP", type);
        } catch (DataIntegrityViolationException e) {
            log.warn("번역 캐시 중복 무시 - postId={}", postId);
        } catch (Exception e) {
            log.error("번역 캐시 저장 실패 - postId={}, type={}, 원인={}", postId, type, e.getMessage());
        }
    }

    /* =====================================================
     * IMAGE
     * ===================================================== */
    private void saveImage(Long postId, MultipartFile image, String type) {

        try {
            String origin = image.getOriginalFilename();
            String rename = UUID.randomUUID() + "_" + origin;

            Path dir = Paths.get(uploadPath, type);
            Files.createDirectories(dir);

            Files.copy(
                    image.getInputStream(),
                    dir.resolve(rename),
                    StandardCopyOption.REPLACE_EXISTING
            );

            String imgPath = accessPath + type + "/" + rename;

            communityDao.insertPostImg(
                    CommunityDto.ImgResponse.builder()
                            .postId(postId)
                            .originName(origin)
                            .renameName(rename)
                            .imgPath(imgPath)
                            .imgLevel(1)
                            .build()
            );

        } catch (IOException e) {
            throw new RuntimeException("이미지 저장 실패", e);
        }
    }
}