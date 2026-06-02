package com.example.menu.community.model.service;

import java.io.IOException;
import java.nio.file.*;
import java.util.*;
import java.util.stream.Collectors;

import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.scheduling.annotation.Scheduled;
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
        // ✅ user.dir 기준으로 절대경로 설정 (target/classes 기준 아님)
        uploadPath = Paths.get(System.getProperty("user.dir"), uploadPath)
                          .toAbsolutePath()
                          .normalize()
                          .toString();
        log.info("uploadPath = {}", uploadPath);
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

        communityDao.deleteCommentByPostId(postId);
        communityDao.deleteTranslationCacheByPostId(postId);
        communityDao.deleteImgByPostId(postId);

        if (communityDao.deletePost(postId) == 0) {
            throw new RuntimeException("삭제 실패");
        }

        for (CommunityDto.ImgResponse img : images) {
            try {
                Path file = Paths.get(uploadPath, post.getType(), img.getRenameName());
                Files.deleteIfExists(file);
                log.info("파일 삭제 완료: {}", file);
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
     * 고아 파일 자동 삭제 (매일 새벽 3시)
     * DB에 없는 파일을 디스크에서 자동 삭제
     * ===================================================== */
    @Scheduled(cron = "0 0 3 * * *")
    public void cleanOrphanFiles() {
        log.info("=== 고아 파일 정리 시작 ===");
        List<String> types = List.of("news", "community");

        for (String type : types) {
            Path dir = Paths.get(uploadPath, type);
            if (!Files.exists(dir)) continue;

            // DB에 등록된 파일명 목록
            Set<String> dbFiles = new HashSet<>(
                    communityDao.selectAllRenameNamesByType(type)
            );

            try (var stream = Files.list(dir)) {
                stream.forEach(filePath -> {
                    String filename = filePath.getFileName().toString();
                    if (!dbFiles.contains(filename)) {
                        try {
                            Files.deleteIfExists(filePath);
                            log.info("고아 파일 삭제: {}", filePath);
                        } catch (IOException e) {
                            log.error("고아 파일 삭제 실패: {}", e.getMessage());
                        }
                    }
                });
            } catch (IOException e) {
                log.error("디렉토리 탐색 실패 [{}]: {}", type, e.getMessage());
            }
        }
        log.info("=== 고아 파일 정리 완료 ===");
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
            String safeName = origin.replaceAll("\\s+", "_")
                                    .replaceAll("[^a-zA-Z0-9._\\-가-힣]", "_");
            String rename = UUID.randomUUID() + "_" + safeName;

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