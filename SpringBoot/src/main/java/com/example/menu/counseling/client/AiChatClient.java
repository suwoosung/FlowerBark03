package com.example.menu.counseling.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

import com.example.menu.counseling.model.dto.CounselingChatRequest;
import com.example.menu.counseling.model.dto.CounselingChatResponse;

@Component
public class AiChatClient {

    private final WebClient webClient;

    public AiChatClient(WebClient.Builder webClientBuilder,
                        @Value("${ai.server.url}") String aiServerUrl) {
        this.webClient = webClientBuilder
                .baseUrl(aiServerUrl)
                .build();
    }

    public CounselingChatResponse chat(CounselingChatRequest request) {
        return webClient.post()
                .uri("/chat")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(CounselingChatResponse.class)
                .block();
    }
}