package com.example.menu.community.controller;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.*;
import java.nio.file.attribute.BasicFileAttributes;
import java.time.Duration;
import java.time.Instant;
import java.util.List;

@RestController
@RequestMapping("/uploads")
public class FileController {

    @Value("${file.upload.path}")
    private String uploadPath;

    @PostConstruct
    public void init() {
        uploadPath = Paths.get(System.getProperty("user.dir"), uploadPath)
                          .toAbsolutePath()
                          .normalize()
                          .toString();
    }

    /** 이미지 서빙 */
    @GetMapping("/{type}/{filename:.+}")
    public ResponseEntity<Resource> serveFile(
            @PathVariable String type,
            @PathVariable String filename
    ) throws MalformedURLException {

        Path filePath = Paths.get(uploadPath).resolve(type).resolve(filename);
        Resource resource = new UrlResource(filePath.toUri());

        if (!resource.exists() || !resource.isReadable()) {
            return ResponseEntity.notFound().build();
        }

        String contentType = "image/jpeg";
        String lower = filename.toLowerCase();
        if (lower.endsWith(".png"))       contentType = "image/png";
        else if (lower.endsWith(".gif"))  contentType = "image/gif";
        else if (lower.endsWith(".webp")) contentType = "image/webp";

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .body(resource);
    }

    /** 경로 확인용 디버그 (운영 시 제거) */
    @GetMapping("/debug")
    public ResponseEntity<String> debug() {
        return ResponseEntity.ok("uploadPath = " + uploadPath);
    }
}