package com.cibertec.catalogservice.service;

import com.cibertec.catalogservice.entity.Doctor;

import java.util.List;
import java.util.Optional;

public interface DoctorService {
    List<Doctor> findAll();// lista de doctores
    Optional<Doctor> findById(Integer id);// buscar por id
    Doctor save(Doctor doctor);// guardar
    void deleteById(Integer id);// eliminar por id
    List<Doctor> findBySpecialtyId(Integer specialtyId);// buscar por id de especialidad
}
