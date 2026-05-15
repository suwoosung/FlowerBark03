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

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CommunityService {

    private final CommunityDao communityDao;

    @Value("${file.upload.path}")
    private String uploadPath;

    @Value("${file.access.path}")
    private String accessPath;

    // ✅ 서버 시작 시 상대경로 → 절대경로 변환 + 폴더 자동 생성
    @PostConstruct
    public void init() {
        uploadPath = Paths.get(uploadPath).toAbsolutePath().toString();
        System.out.println("[CommunityService UPLOAD PATH] " + uploadPath);
    }

    /** ── 게시글 생성 ── */
    @Transactional
    public void create(CommunityDto.Request dto, Long userNo, MultipartFile image) {
        dto.setUserNo(userNo != null ? userNo : 1L);

        if (communityDao.insertPost(dto) == 0) {
            throw new RuntimeException("게시글 생성 실패");
        }

        if (image != null && !image.isEmpty()) {
            saveImage(dto.getPostId(), image, dto.getType());
        }
    }

    /** ── 이미지 저장 ── */
    private void saveImage(Long postId, MultipartFile image, String type) {
        try {
            String originName = image.getOriginalFilename();
            String renameName = UUID.randomUUID() + "_" + originName;

            // ✅ uploads/community/community/ 또는 uploads/community/news/
            Path dir = Paths.get(uploadPath, type);
            Files.createDirectories(dir);

            Path targetPath = dir.resolve(renameName);
            Files.copy(image.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);

            // ✅ DB 접근 경로: /images/community/community/파일명
            String imgPath = accessPath + type + "/" + renameName;

            CommunityDto.ImgResponse img = CommunityDto.ImgResponse.builder()
                    .postId(postId)
                    .originName(originName)
                    .renameName(renameName)
                    .imgPath(imgPath)
                    .imgLevel(1)
                    .build();

            communityDao.insertPostImg(img);

            System.out.println("[이미지 저장] " + targetPath);
            System.out.println("[DB imgPath] " + imgPath);

        } catch (IOException e) {
            throw new RuntimeException("이미지 저장 실패: " + e.getMessage(), e);
        }
    }

    /** ── 게시글 목록 ── */
    public Map<String, Object> getList(String type, int page, int size, String sort, String keyword) {
        int offset = page * size;
        String orderBy = sort.equals("Top") ? "P.LIKE_COUNT DESC" : "P.CREATE_DATE DESC";

        List<CommunityDto.Response> list = communityDao.selectPostList(type, size, offset, orderBy, keyword);
        int total = communityDao.countPost(type, keyword);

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

        if (post == null) throw new RuntimeException("게시글을 찾을 수 없습니다.");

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

    /** ── 게시글 수정 ── */
    @Transactional
    public void update(Long postId, CommunityDto.Request dto, MultipartFile image) {
        if (communityDao.updatePost(postId, dto) == 0) {
            throw new RuntimeException("수정 실패");
        }

        if (image != null && !image.isEmpty()) {
            communityDao.deleteImgByPostId(postId);
            saveImage(postId, image, dto.getType());
        }
    }

    /** ── 게시글 삭제 ── */
    @Transactional
    public void delete(Long postId) {
        CommunityDto.Response post = communityDao.selectPostById(postId);
        List<CommunityDto.ImgResponse> images = communityDao.selectImgByPostId(postId);

        communityDao.deleteCommentByPostId(postId);
        communityDao.deleteImgByPostId(postId);

        if (communityDao.deletePost(postId) == 0) {
            throw new RuntimeException("삭제 실패");
        }

        // ✅ 실제 파일 삭제
        for (CommunityDto.ImgResponse img : images) {
            Path filePath = Paths.get(uploadPath, post.getType(), img.getRenameName());
            try {
                Files.deleteIfExists(filePath);
            } catch (IOException e) {
                System.err.println("파일 삭제 실패: " + filePath + " - " + e.getMessage());
            }
        }
    }

    /** ── 댓글 로직 ── */
    public List<CommunityDto.CommentResponse> getComments(Long postId) {
        return communityDao.selectCommentByPostId(postId);
    }

    public void createComment(CommunityDto.CommentRequest dto, Long userNo) {
        dto.setUserNo(userNo != null ? userNo : 1L);
        if (communityDao.insertComment(dto) == 0) throw new RuntimeException("댓글 작성 실패");
    }

    public void deleteComment(Long commentId) {
        if (communityDao.deleteComment(commentId) == 0) throw new RuntimeException("댓글 삭제 실패");
    }
}