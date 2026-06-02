package com.example.menu.community.model.dao;

import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import com.example.menu.community.model.dto.CommunityDto;

@Mapper
public interface CommunityDao {

    // ── 게시글 ──────────────────────────
    int insertPost(CommunityDto.Request dto);

    List<CommunityDto.Response> selectPostList(
        @Param("type")    String type,
        @Param("limit")   int limit,
        @Param("offset")  int offset,
        @Param("orderBy") String orderBy,
        @Param("keyword") String keyword
    );

    int countPost(
        @Param("type")    String type,
        @Param("keyword") String keyword
    );

    // ✅ 일본어 검색 추가
    List<CommunityDto.Response> selectPostListInJapanese(
        @Param("type")    String type,
        @Param("limit")   int limit,
        @Param("offset")  int offset,
        @Param("orderBy") String orderBy,
        @Param("keyword") String keyword
    );

    int countPostInJapanese(
        @Param("type")    String type,
        @Param("keyword") String keyword
    );

    CommunityDto.Response selectPostById(@Param("postId") Long postId);

    int updatePost(
        @Param("postId") Long postId,
        @Param("dto")    CommunityDto.Request dto
    );

    int deletePost(@Param("postId") Long postId);

    // ── 이미지 ──────────────────────────
    int insertPostImg(CommunityDto.ImgResponse dto);
    List<CommunityDto.ImgResponse> selectImgByPostId(@Param("postId") Long postId);
    int deleteImgByPostId(@Param("postId") Long postId);

    // ── 조회수 / 좋아요 ──────────────────
    int increaseViewCount(@Param("postId") Long postId);
    int increaseLikeCount(@Param("postId") Long postId);

    // ── 댓글 ────────────────────────────
    int insertComment(CommunityDto.CommentRequest dto);
    List<CommunityDto.CommentResponse> selectCommentByPostId(@Param("postId") Long postId);
    int deleteComment(@Param("commentId") Long commentId);
    int deleteCommentByPostId(@Param("postId") Long postId);

	void deleteTranslationCacheByPostId(Long postId);

	List<String> selectAllRenameNamesByType(String type);
}