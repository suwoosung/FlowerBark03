package com.example.menu.diary.model.service;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import com.example.menu.diary.model.dao.DiaryDao;
import com.example.menu.diary.model.dto.DiaryDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class DiaryService {

    private final DiaryDao diaryDao;

    @Transactional
    public DiaryDto.Response create(DiaryDto.Request dto, Long userNo) {
        dto.setUserNo(userNo);
        if (diaryDao.insertDiary(dto) == 0) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "일기 저장에 실패했습니다.");
        }
        return getOne(dto.getDiaryId(), userNo);
    }

    public List<DiaryDto.Response> getList(Long userNo) {
        return diaryDao.selectDiaryList(userNo);
    }

    public DiaryDto.Response getOne(Long diaryId, Long userNo) {
        DiaryDto.Response diary = diaryDao.selectDiaryById(diaryId, userNo);
        if (diary == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "일기를 찾을 수 없습니다.");
        }
        return diary;
    }

    @Transactional
    public DiaryDto.Response update(Long diaryId, DiaryDto.Request dto, Long userNo) {
        if (diaryDao.updateDiary(diaryId, userNo, dto) == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "수정할 일기를 찾을 수 없습니다.");
        }
        return getOne(diaryId, userNo);
    }

    @Transactional
    public void delete(Long diaryId, Long userNo) {
        // ✅ 번역 캐시 먼저 삭제
        try {
            diaryDao.deleteTranslationCacheByDiaryId(diaryId);
            log.info("일기 번역 캐시 삭제 완료 - diaryId={}", diaryId);
        } catch (Exception e) {
            log.warn("일기 번역 캐시 삭제 실패 (무시) - diaryId={}", diaryId);
        }

        if (diaryDao.softDeleteDiary(diaryId, userNo) == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "삭제할 일기를 찾을 수 없습니다.");
        }
    }
}