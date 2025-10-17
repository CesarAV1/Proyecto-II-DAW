package com.cibertec.appointmentservice.service;

import com.cibertec.appointmentservice.entity.Appointment;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AppointmentService {
    List<Appointment> findAll();
    Optional<Appointment> findById(Integer id);
    Appointment save(Appointment appointment);
    void deleteById(Integer id);
    List<Appointment> findByPatientId(Integer patientId);
    List<Appointment> findByDoctorId(Integer doctorId);

    //Buscamos todas las citas de un doctor en una fecha específica.
    List<Appointment> findByDoctorIdAndDate(Integer doctorId, LocalDate date);

    //Calculamos los intervalos de tiempo realmente disponibles para un doctor en una fecha específica.
    List<String> findAvailableTimeSlots(Integer doctorId, LocalDate date);

    //Buscamos todas las citas en una fecha específica.
    List<Appointment> findByDate(LocalDate date);
}