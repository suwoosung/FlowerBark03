package com.example.menu.save.dto;

import lombok.Data;

@Data
public class GameSaveDto {

    private String stage;
    private int score;
    private int level;
    private String data; // JSON or 상태 저장용
}