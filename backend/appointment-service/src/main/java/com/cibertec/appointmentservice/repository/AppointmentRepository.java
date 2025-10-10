package com.cibertec.appointmentservice.repository;

import com.cibertec.appointmentservice.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
<<<<<<< HEAD

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;

=======
import java.util.List;
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562

public interface AppointmentRepository extends JpaRepository<Appointment, Integer> {

    List<Appointment> findByPatientId(Integer patientId);// Listar citas por paciente

    List<Appointment> findByDoctorId(Integer doctorId);// Listar citas por doctor
<<<<<<< HEAD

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
=======
}
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
