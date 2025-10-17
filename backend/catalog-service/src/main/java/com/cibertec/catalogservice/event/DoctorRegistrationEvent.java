package com.cibertec.catalogservice.event;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public record DoctorRegistrationEvent(
        Long userId,
        String firstName,
        String lastName,
        String email,
        Integer specialtyId
) {}