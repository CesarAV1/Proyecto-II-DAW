package com.cibertec.catalogservice.repository;

import com.cibertec.catalogservice.entity.Schedule;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ScheduleRepository extends JpaRepository<Schedule, Integer> {
    List<Schedule> findByDoctorId(Integer doctorId);
}