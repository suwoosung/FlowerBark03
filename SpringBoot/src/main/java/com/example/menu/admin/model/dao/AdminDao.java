package com.example.menu.admin.model.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import com.example.menu.admin.model.dto.AdminDto;

@Mapper
public interface AdminDao {

    int countUsers(@Param("keyword") String keyword);

    List<AdminDto.UserResponse> selectUsers(
            @Param("keyword") String keyword,
            @Param("limit") int limit,
            @Param("offset") int offset
    );

    int updateUserRole(
            @Param("userNo") Long userNo,
            @Param("roleId") Integer roleId
    );

    int updateUserStatus(
            @Param("userNo") Long userNo,
            @Param("status") String status
    );

    int countPosts(@Param("keyword") String keyword);

    int countDiaries();

    List<AdminDto.PostResponse> selectPosts(
            @Param("keyword") String keyword,
            @Param("limit") int limit,
            @Param("offset") int offset
    );

    int deleteCommentsByPostId(@Param("postId") Long postId);

    int deleteImagesByPostId(@Param("postId") Long postId);

    int deletePost(@Param("postId") Long postId);
}
