package com.example.menu.counseling.client;

import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

import com.example.menu.counseling.model.dto.CounselingChatRequest;
import com.example.menu.counseling.model.dto.CounselingChatResponse;

@Component
public class AiChatClient {

    private final WebClient webClient;

    public AiChatClient(WebClient.Builder webClientBuilder) {
        this.webClient = webClientBuilder
                .baseUrl("http://localhost:8000")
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