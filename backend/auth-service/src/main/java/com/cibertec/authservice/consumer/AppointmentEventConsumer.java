package com.cibertec.authservice.consumer;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
public class AppointmentEventConsumer {

    private static final Logger LOGGER = LoggerFactory.getLogger(AppointmentEventConsumer.class);

    public static final String QUEUE_NAME = "appointment-queue";

    @RabbitListener(queues = QUEUE_NAME)
    public void consumeMessage(String message) {
        LOGGER.info(String.format("Mensaje recibido de la cola '%s': %s", QUEUE_NAME, message));
        // si da tiempo añadir una lógica para enviar un correo de confirmación al paciente.
        // Por ejemplo: emailService.sendConfirmationEmail(message);
    }
}