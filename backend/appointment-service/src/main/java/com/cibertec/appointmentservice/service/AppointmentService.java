package com.cibertec.appointmentservice.service;

import com.cibertec.appointmentservice.entity.Appointment;
<<<<<<< HEAD

import java.time.LocalDate;
=======
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
import java.util.List;
import java.util.Optional;

public interface AppointmentService {
    List<Appointment> findAll();
    Optional<Appointment> findById(Integer id);
    Appointment save(Appointment appointment);
    void deleteById(Integer id);
    List<Appointment> findByPatientId(Integer patientId);
    List<Appointment> findByDoctorId(Integer doctorId);
<<<<<<< HEAD

    //Buscamos todas las citas de un doctor en una fecha específica.
    List<Appointment> findByDoctorIdAndDate(Integer doctorId, LocalDate date);

    //Calculamos los intervalos de tiempo realmente disponibles para un doctor en una fecha específica.
    List<String> findAvailableTimeSlots(Integer doctorId, LocalDate date);

    //Buscamos todas las citas en una fecha específica.
    List<Appointment> findByDate(LocalDate date);
}
=======
}
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
