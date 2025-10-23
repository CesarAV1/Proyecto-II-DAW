package com.cibertec.catalogservice.service;

import com.cibertec.catalogservice.entity.Doctor;
import com.cibertec.catalogservice.entity.Schedule;

import java.util.List;
import java.util.Optional;

public interface ScheduleService {
    List<Schedule> findAll();// lista de horarios
    Optional<Schedule> findById(Integer id);// buscar por id
    Schedule save(Schedule schedule);// guardar
    void deleteById(Integer id);// eliminar por id
    List<Schedule> findByDoctorId(Integer doctorId);// buscar por id de doctor
}
