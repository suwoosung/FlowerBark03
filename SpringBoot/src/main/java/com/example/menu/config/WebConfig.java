package com.example.menu.config;

import java.nio.file.Paths;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Value("${file.upload.path}")
    private String uploadPath;

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {

        String absolutePath =
                Paths.get(uploadPath)
                        .toAbsolutePath()
                        .toString()
                        .replace("\\", "/");

        if (!absolutePath.endsWith("/")) {
            absolutePath += "/";
        }

        System.out.println("✅ STATIC PATH: " + absolutePath);

        registry.addResourceHandler("/uploads/**")
                .addResourceLocations("file:" + absolutePath);
    }
}