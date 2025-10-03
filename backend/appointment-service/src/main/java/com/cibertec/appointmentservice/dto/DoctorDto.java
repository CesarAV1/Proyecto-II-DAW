package com.cibertec.appointmentservice.dto;

public record DoctorDto(
        Integer id,
        String firstName,
        String lastName,
        SpecialtyDto specialty
) {
}
