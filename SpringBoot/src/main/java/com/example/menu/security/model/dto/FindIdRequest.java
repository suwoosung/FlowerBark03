package com.example.menu.security.model.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class FindIdRequest {
    private String name;
    private String phone;
    private String email;
}