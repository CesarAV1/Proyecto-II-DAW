package com.cibertec.authservice.dto;

public record DoctorRegistrationRequest(
        String firstName,
        String lastName,
        String email,
        String password,
        Integer specialtyId
) {}