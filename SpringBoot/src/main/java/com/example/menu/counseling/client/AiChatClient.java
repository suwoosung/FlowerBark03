package com.example.menu.counseling.client;

import java.util.HashMap;
import java.util.Map;

import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

@Component
public class AiChatClient {

	private final WebClient webClient;
	
	public AiChatClient(WebClient.Builder webClientBuilder) {
		this.webClient = webClientBuilder
				.baseUrl("http://localhost:8000")
				.build();
	}
	
	public String requestAnswer(String message) {
		Map<String,String>requestBody= new HashMap<>();
		requestBody.put("message", message);
		
		Map response=webClient.post().uri("/chat")
				.bodyValue(requestBody)
				.retrieve()
				.bodyToMono(Map.class)
				.block();
		
		return (String) response.get("answer");
	}
}
