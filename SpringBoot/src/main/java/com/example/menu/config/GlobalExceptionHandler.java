package com.example.menu.config;

import com.example.menu.security.exception.DuplicateFieldException;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(DuplicateFieldException.class)
    public ResponseEntity<?> handleDuplicate(DuplicateFieldException e) {
        return ResponseEntity
            .status(409)
            .body(Map.of("field", e.getField()));
    }
}