package com.example.menu.user.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface UserMapper {

	void updateNickname(@Param("userId") Long userId, @Param("nickname") String nickname);

	void deleteUser(@Param("userId") Long userId);

	String findPasswordByUserId(@Param("userId") Long userId);

	void updatePassword(@Param("userId") Long userId, @Param("password") String password);

	// 비밀번호 찾기용
    Long findUserNoByNameAndUsername(@Param("name") String name, @Param("username") String username);
    Long findUserNoByEmail(@Param("email") String email);
    Long findUserNoByPhone(@Param("phone") String phone);
    String findEmailByUserId(@Param("userId") Long userId);
}