package com.example.menu.save.service;

import org.springframework.stereotype.Service;

import com.example.menu.save.dto.GameSaveDto;
import com.example.menu.save.mapper.SaveMapper;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class SaveService {

    private final SaveMapper saveMapper;

    public GameSaveDto load(Long userNo) {
        return saveMapper.selectSave(userNo);
    }

    public void save(Long userNo, GameSaveDto dto) {
        saveMapper.upsertSave(userNo, dto);
    }

    public void delete(Long userNo) {
        saveMapper.deleteSave(userNo);
    }
}