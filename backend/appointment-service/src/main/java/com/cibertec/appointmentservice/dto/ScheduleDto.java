package com.cibertec.appointmentservice.dto;

import java.time.LocalTime;

public record ScheduleDto(
        Integer id,
        Integer dayOfWeek,
        LocalTime startTime,
        LocalTime endTime
) {
}
