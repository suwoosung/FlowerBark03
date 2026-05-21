package com.example.menu.community.model.service;

import java.io.IOException;
import java.nio.file.*;
import java.util.*;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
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

    /** ── 게시글 생성 ── */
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
            saveImage(
                    dto.getPostId(),
                    image,
                    dto.getType()
            );
        }

        // ✅ 번역 캐시 저장
        String originalText =
                dto.getTitle() + " " + dto.getContent();

        searchService.saveTranslationCache(
                dto.getPostId(),
                originalText,
                "JP",
                dto.getType() // community 또는 news
        );
    }

    /** ── 이미지 저장 ── */
    private void saveImage(
            Long postId,
            MultipartFile image,
            String type
    ) {

        try {

            String originName =
                    image.getOriginalFilename();

            String renameName =
                    UUID.randomUUID() + "_"
                            + originName;

            Path dir =
                    Paths.get(uploadPath, type);

            Files.createDirectories(dir);

            Path targetPath =
                    dir.resolve(renameName);

            Files.copy(
                    image.getInputStream(),
                    targetPath,
                    StandardCopyOption.REPLACE_EXISTING
            );

            String imgPath =
                    accessPath
                            + type
                            + "/"
                            + renameName;

            CommunityDto.ImgResponse img =
                    CommunityDto.ImgResponse.builder()
                            .postId(postId)
                            .originName(originName)
                            .renameName(renameName)
                            .imgPath(imgPath)
                            .imgLevel(1)
                            .build();

            communityDao.insertPostImg(img);

        } catch (IOException e) {

            throw new RuntimeException(
                    "이미지 저장 실패: "
                            + e.getMessage(),
                    e
            );
        }
    }

    /** ── 게시글 목록 (💡 Dao @Param 구조에 완벽 일치하도록 적용) ── */
    public Map<String, Object> getList(
            String type,
            int page,
            int size,
            String sort,
            String keyword,
            String lang
    ) {

        int offset = page * size;

        // 정렬 쿼리 스트링 분기
        String orderBy =
                sort.equals("Top")
                        ? "P.LIKE_COUNT DESC"
                        : "P.CREATE_DATE DESC";

        List<CommunityDto.Response> list;
        int total;

        // ✅ 일본어 검색 (lang이 jp이고, 검색어가 실제로 존재할 때)
        if ("jp".equalsIgnoreCase(lang)
                && keyword != null
                && !keyword.isBlank()) {

            // Dao 인터페이스 선언 순서대로 파라미터 바인딩 전달
            list = communityDao.selectPostListInJapanese(type, size, offset, orderBy, keyword);
            total = communityDao.countPostInJapanese(type, keyword);

        } else {

            // ✅ 일반 한글 및 기본 검색
            list = communityDao.selectPostList(type, size, offset, orderBy, keyword);
            total = communityDao.countPost(type, keyword);
        }

        Map<String, Object> result = new HashMap<>();
        result.put("content", list);
        result.put("totalElements", total);
        result.put(
                "totalPages",
                (int) Math.ceil(
                        (double) total / size
                )
        );
        result.put("currentPage", page);

        return result;
    }

    /** ── 게시글 상세 조회 ── */
    @Transactional
    public CommunityDto.Response getOne(Long postId) {

        communityDao.increaseViewCount(postId);

        CommunityDto.Response post =
                communityDao.selectPostById(postId);

        if (post == null) {
            throw new RuntimeException(
                    "게시글을 찾을 수 없습니다."
            );
        }

        post.setImages(
                communityDao.selectImgByPostId(postId)
        );

        post.setComments(
                communityDao.selectCommentByPostId(postId)
        );

        return post;
    }

    /** ── 좋아요 ── */
    public void like(Long postId) {

        if (communityDao.increaseLikeCount(postId) == 0) {
            throw new RuntimeException("좋아요 실패");
        }
    }

    /** ── 게시글 수정 ── */
    @Transactional
    public void update(
            Long postId,
            CommunityDto.Request dto,
            MultipartFile image
    ) {

        if (communityDao.updatePost(postId, dto) == 0) {
            throw new RuntimeException("수정 실패");
        }

        if (image != null && !image.isEmpty()) {

            communityDao.deleteImgByPostId(postId);

            saveImage(
                    postId,
                    image,
                    dto.getType()
            );
        }

        // ✅ 번역 캐시 갱신
        String originalText =
                dto.getTitle() + " " + dto.getContent();

        searchService.saveTranslationCache(
                postId,
                originalText,
                "JP",
                dto.getType() // community 또는 news
        );
    }

    /** ── 게시글 삭제 ── */
    @Transactional
    public void delete(Long postId) {

        CommunityDto.Response post =
                communityDao.selectPostById(postId);

        List<CommunityDto.ImgResponse> images =
                communityDao.selectImgByPostId(postId);

        communityDao.deleteCommentByPostId(postId);

        communityDao.deleteImgByPostId(postId);

        if (communityDao.deletePost(postId) == 0) {
            throw new RuntimeException("삭제 실패");
        }

        for (CommunityDto.ImgResponse img : images) {

            Path filePath =
                    Paths.get(
                            uploadPath,
                            post.getType(),
                            img.getRenameName()
                    );

            try {

                Files.deleteIfExists(filePath);

            } catch (IOException e) {

                System.err.println(
                        "파일 삭제 실패: "
                                + filePath
                                + " - "
                                + e.getMessage()
                );
            }
        }
    }

    /** ── 댓글 조회 ── */
    public List<CommunityDto.CommentResponse> getComments(
            Long postId
    ) {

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
    public void deleteComment(Long commentId) {

        if (communityDao.deleteComment(commentId) == 0) {
            throw new RuntimeException("댓글 삭제 실패");
        }
    }
}