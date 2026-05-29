package com.example.menu.security.exception;

public class DuplicateFieldException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    private final String field;

    public DuplicateFieldException(String field, String message) {
        super(message);
        this.field = field;
    }

    public String getField() {
        return field;
    }
}