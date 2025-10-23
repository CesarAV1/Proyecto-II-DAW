package com.cibertec.authservice.dto;

public record UserUpdateDto(
        String firstName,
        String lastName,
        String email
) {}