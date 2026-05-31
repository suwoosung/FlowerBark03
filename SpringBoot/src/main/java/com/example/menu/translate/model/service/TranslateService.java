package com.example.menu.translate.model.service;

import java.util.Map;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import com.example.menu.translate.model.dao.TranslateDao;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class TranslateService {

	private final TranslateDao translateDao;

	private final RestTemplate restTemplate = new RestTemplate();

	@org.springframework.beans.factory.annotation.Value("${ai.server.url}")
	private String aiServerUrl;

	// 캐시 조회
	public String getCache(String original, String targetLang, String type, Long postId) {
		Map<String, Object> result = translateDao.getCache(original, targetLang, type, postId);
		return result != null ? (String) result.get("TRANSLATED") : null;
	}

	// 캐시 저장
	public void saveCache(String original, String translated, String targetLang, String type, Long postId) {
		// ✅ 유효하지 않은 번역 저장 차단
		if (translated == null || translated.isBlank() || translated.equals(original)
				|| !containsJapanese(translated)) {
			System.out.println("❌ 캐시 저장 차단 - original=" + original + ", translated=" + translated);
			return;
		}

		System.out.println("✅ 캐시 저장 통과 - original=" + original + ", translated=" + translated);

		try {
			translateDao.saveCache(original, translated, targetLang, type, postId);
		} catch (Exception e) {
			// 중복/경쟁 저장은 무시
		}
	}

	public String translate(String original, String targetLang) {
		if (original == null || original.isBlank() || targetLang == null) {
			return null;
		}

		String src = switch (targetLang) {
			case "KR" -> "ja";
			case "JP" -> "ko";
			default -> "ko";
		};
		String target = switch (targetLang) {
			case "KR" -> "ko";
			case "JP" -> "ja";
			default -> "ja";
		};

		try {
			Map<String, String> requestBody = Map.of(
				"text", original.trim(),
				"src", src,
				"target", target
			);

			@SuppressWarnings("unchecked")
			Map<String, Object> response = restTemplate.postForObject(
				aiServerUrl + "/translate",
				requestBody,
				Map.class
			);

			if (response != null && response.get("translatedText") != null) {
				return response.get("translatedText").toString().trim();
			}
		} catch (Exception e) {
			log.error("번역 API 호출 실패: original={}, targetLang={}", original, targetLang, e);
		}

		return null;
	}

	// ✅ 일본어 포함 여부 검증
	private boolean containsJapanese(String text) {
		if (text == null)
			return false;
		for (char c : text.toCharArray()) {
			if ((c >= '\u3040' && c <= '\u309F') || // 히라가나
					(c >= '\u30A0' && c <= '\u30FF') || // 가타카나
					(c >= '\u4E00' && c <= '\u9FFF')) { // 한자 (CJK)
				return true;
			}
		}
		return false;
	}
}