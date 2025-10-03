package com.cibertec.appointmentservice.repository;

import com.cibertec.appointmentservice.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Integer> {

    List<Appointment> findByPatientId(Integer patientId);// Listar citas por paciente

    List<Appointment> findByDoctorId(Integer doctorId);// Listar citas por doctor
}
