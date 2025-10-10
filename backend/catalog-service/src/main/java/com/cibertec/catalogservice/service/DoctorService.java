package com.cibertec.catalogservice.service;

import com.cibertec.catalogservice.entity.Doctor;
<<<<<<< HEAD
import com.cibertec.catalogservice.event.DoctorRegistrationEvent;
=======
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562

import java.util.List;
import java.util.Optional;

public interface DoctorService {
    List<Doctor> findAll();// lista de doctores
<<<<<<< HEAD
    Optional<Doctor> findById(Integer id);// buscar por ID
    Doctor save(Doctor doctor);// guardar
    Optional<Doctor> update(Integer id, Doctor doctorDetails);
    void deleteById(Integer id);// eliminar por ID
    List<Doctor> findBySpecialtyId(Integer specialtyId);// buscar por ID de especialidad
    Optional<Doctor> findByEmail(String email);// buscar por email
    Doctor createDoctorFromEvent(DoctorRegistrationEvent event);
=======
    Optional<Doctor> findById(Integer id);// buscar por id
    Doctor save(Doctor doctor);// guardar
    void deleteById(Integer id);// eliminar por id
    List<Doctor> findBySpecialtyId(Integer specialtyId);// buscar por id de especialidad
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
}
