package com.cibertec.appointmentservice.repository;

import com.cibertec.appointmentservice.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;


public interface AppointmentRepository extends JpaRepository<Appointment, Integer> {

    List<Appointment> findByPatientId(Integer patientId);// Listar citas por paciente

    List<Appointment> findByDoctorId(Integer doctorId);// Listar citas por doctor

    /**
     * Buscamos una cita específica por doctor, fecha y hora para evitar duplicados.
     */
    Optional<Appointment> findByDoctorIdAndDateAndTime(Integer doctorId, LocalDate date, LocalTime time);

    /**
     * Buscamos todas las citas de un doctor en una fecha específica.
     */
    List<Appointment> findByDoctorIdAndDate(Integer doctorId, LocalDate date);

    /**
     * Buscamos una cita por doctor, fecha y hora, excluyendo un ID específico.
     */
    Optional<Appointment> findByDoctorIdAndDateAndTimeAndIdNot(Integer doctorId, LocalDate date, LocalTime time, Integer id);

    /**
     * Buscamos todas las citas en una fecha específica.
     */
    List<Appointment> findByDate(LocalDate date);
}