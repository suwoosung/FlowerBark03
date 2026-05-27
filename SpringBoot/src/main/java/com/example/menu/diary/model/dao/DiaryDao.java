package com.example.menu.diary.model.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import com.example.menu.diary.model.dto.DiaryDto;

@Mapper
public interface DiaryDao {

    int insertDiary(DiaryDto.Request dto);

    List<DiaryDto.Response> selectDiaryList(@Param("userNo") Long userNo);

    DiaryDto.Response selectDiaryById(
            @Param("diaryId") Long diaryId,
            @Param("userNo") Long userNo
    );

    int updateDiary(
            @Param("diaryId") Long diaryId,
            @Param("userNo") Long userNo,
            @Param("dto") DiaryDto.Request dto
    );

    int softDeleteDiary(
            @Param("diaryId") Long diaryId,
            @Param("userNo") Long userNo
    );

	void deleteTranslationCacheByDiaryId(Long diaryId);
}
