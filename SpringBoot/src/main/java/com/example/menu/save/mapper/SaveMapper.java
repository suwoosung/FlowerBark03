package com.example.menu.save.mapper;

import org.apache.ibatis.annotations.Mapper;
import com.example.menu.save.dto.GameSaveDto;

@Mapper
public interface SaveMapper {

    GameSaveDto selectSave(Long userNo);

    void upsertSave(Long userNo, GameSaveDto dto);

    void deleteSave(Long userNo);
}