package com.cibertec.catalogservice.service;

import com.cibertec.catalogservice.event.DoctorRegistrationEvent;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class KafkaConsumerService {

    private static final Logger logger = LoggerFactory.getLogger(KafkaConsumerService.class);

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private DoctorService doctorService;

    @KafkaListener(topics = "doctor-registration-topic", groupId = "catalog-group")
    public void consumeDoctorRegistrationEvent(String message) {
        try {
            logger.info("==> Mensaje JSON crudo recibido del topic de registro de doctor: {}", message);
            DoctorRegistrationEvent event = objectMapper.readValue(message, DoctorRegistrationEvent.class);

            logger.info("==> Evento deserializado. Procediendo a crear perfil para userId: {}", event.userId());
            doctorService.createDoctorFromEvent(event);

        } catch (JsonProcessingException e) {
            logger.error("Error fatal al deserializar el mensaje de registro de doctor. El mensaje no se procesará. Mensaje: {}", message, e);
        } catch (Exception e) {
            logger.error("Error inesperado al procesar el evento de registro de doctor. Mensaje: {}. Error: {}", message, e.getMessage(), e);
        }
    }
}