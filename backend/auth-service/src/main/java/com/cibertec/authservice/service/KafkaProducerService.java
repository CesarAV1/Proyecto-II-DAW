package com.cibertec.authservice.service;

import com.cibertec.authservice.entity.User;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class KafkaProducerService {

    private static final Logger logger = LoggerFactory.getLogger(KafkaProducerService.class);

    private final KafkaTemplate<String, String> kafkaTemplate;
    private final ObjectMapper objectMapper; // 1. Inyectar ObjectMapper

    private static final String USER_REGISTRATION_AUDIT_TOPIC = "user-registration-audit-topic";
    private static final String DOCTOR_REGISTRATION_TOPIC = "doctor-registration-topic";

    public KafkaProducerService(KafkaTemplate<String, String> kafkaTemplate, ObjectMapper objectMapper) {
        this.kafkaTemplate = kafkaTemplate;
        this.objectMapper = objectMapper;
    }

    @Async
    public void sendUserRegistrationEvent(String message) {
        kafkaTemplate.send(USER_REGISTRATION_AUDIT_TOPIC, message);
    }

    @Async
    public void sendDoctorRegistrationEvent(User user, Integer specialtyId) {
        try {
            Map<String, Object> eventData = new HashMap<>();
            eventData.put("userId", user.getId());
            eventData.put("firstName", user.getFirstName());
            eventData.put("lastName", user.getLastName());
            eventData.put("email", user.getEmail());
            eventData.put("specialtyId", specialtyId);

            String jsonMessage = objectMapper.writeValueAsString(eventData);

            logger.info("Enviando evento de registro de doctor al topic '{}': {}", DOCTOR_REGISTRATION_TOPIC, jsonMessage);
            this.kafkaTemplate.send(DOCTOR_REGISTRATION_TOPIC, jsonMessage);

        } catch (JsonProcessingException e) {
            logger.error("Error al serializar el evento de registro de doctor para userId: {}", user.getId(), e);
        }
    }
}