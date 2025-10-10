package com.cibertec.authservice.config;

import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.config.TopicBuilder;

@Configuration
public class KafkaTopicConfig {

    @Bean
    public NewTopic userRegistrationTopic() {
        return TopicBuilder.name("user-registration-topic")
                .partitions(1)
                .replicas(1)
                .build();
    }
<<<<<<< HEAD

    @Bean
    public NewTopic doctorRegistrationTopic() {
        return TopicBuilder.name("doctor-registration-topic")
                .partitions(1)
                .replicas(1)
                .build();
    }
=======
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
}