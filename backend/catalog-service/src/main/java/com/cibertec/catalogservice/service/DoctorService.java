package com.cibertec.catalogservice.service;

import com.cibertec.catalogservice.entity.Doctor;
import com.cibertec.catalogservice.event.DoctorRegistrationEvent;

import java.util.List;
import java.util.Optional;

public interface DoctorService {
    List<Doctor> findAll();// lista de doctores
    Optional<Doctor> findById(Integer id);// buscar por ID
    Doctor save(Doctor doctor);// guardar
    Optional<Doctor> update(Integer id, Doctor doctorDetails);
    void deleteById(Integer id);// eliminar por ID
    List<Doctor> findBySpecialtyId(Integer specialtyId);// buscar por ID de especialidad
    Optional<Doctor> findByEmail(String email);// buscar por email
    Doctor createDoctorFromEvent(DoctorRegistrationEvent event);
}
