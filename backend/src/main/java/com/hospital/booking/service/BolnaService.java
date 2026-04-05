package com.hospital.booking.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class BolnaService {

    @Value("${bolna.api.key}")
    private String apiKey;

    @Value("${bolna.agent.id}")
    private String agentId;

    private final RestTemplate restTemplate = new RestTemplate();

    public Map<String, Object> initiateCall(String phone) {
        String url = "https://api.bolna.ai/call";
        
        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "Bearer " + apiKey);
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, String> body = new HashMap<>();
        body.put("agent_id", agentId);
        body.put("recipient_phone_number", phone);

        HttpEntity<Map<String, String>> request = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<Map> response = restTemplate.postForEntity(url, request, Map.class);
            return response.getBody();
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Failed to initiate call: " + e.getMessage());
            return error;
        }
    }
}
