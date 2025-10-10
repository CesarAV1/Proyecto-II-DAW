package com.cibertec.catalogservice.service.impl;

import com.cibertec.catalogservice.entity.Doctor;
<<<<<<< HEAD
import com.cibertec.catalogservice.entity.Specialty;
import com.cibertec.catalogservice.event.DoctorRegistrationEvent;
import com.cibertec.catalogservice.repository.DoctorRepository;
import com.cibertec.catalogservice.repository.SpecialtyRepository;
import com.cibertec.catalogservice.service.DoctorService;
import jakarta.persistence.EntityNotFoundException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

=======
import com.cibertec.catalogservice.repository.DoctorRepository;
import com.cibertec.catalogservice.service.DoctorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
import java.util.List;
import java.util.Optional;

@Service
public class DoctorServiceImpl implements DoctorService {

<<<<<<< HEAD
    private static final Logger logger = LoggerFactory.getLogger(DoctorServiceImpl.class);

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private SpecialtyRepository specialtyRepository;

=======
    @Autowired
    private DoctorRepository doctorRepository;

>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
    @Override
    public List<Doctor> findAll() {
        return doctorRepository.findAll();
    }

    @Override
    public Optional<Doctor> findById(Integer id) {
        return doctorRepository.findById(id);
    }

    @Override
    public Doctor save(Doctor doctor) {
        return doctorRepository.save(doctor);
    }

    @Override
<<<<<<< HEAD
    public Optional<Doctor> update(Integer id, Doctor doctorDetails) {
        return doctorRepository.findById(id)
                .map(existingDoctor -> {
                    //Cargamos la especialidad nueva
                    Specialty specialty = specialtyRepository.findById(doctorDetails.getSpecialty().getId())
                            .orElseThrow(() -> new EntityNotFoundException("Especialidad no encontrada con id: " + doctorDetails.getSpecialty().getId()));

                    // Actualizamos solo los campos del formulario
                    existingDoctor.setFirstName(doctorDetails.getFirstName());
                    existingDoctor.setLastName(doctorDetails.getLastName());
                    existingDoctor.setEmail(doctorDetails.getEmail());
                    existingDoctor.setSpecialty(specialty);

                    // El 'userId' original de 'existingDoctor' se preserva automáticamente.
                    logger.info("Actualizando doctor con ID: {}. El userId {} se preserva.", id, existingDoctor.getUserId());

                    //Guardamos la entidad actualizada
                    return doctorRepository.save(existingDoctor);
                });
    }

    @Override
=======
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
    public void deleteById(Integer id) {
        doctorRepository.deleteById(id);
    }

    @Override
    public List<Doctor> findBySpecialtyId(Integer specialtyId) {
        return doctorRepository.findBySpecialtyId(specialtyId);
    }
<<<<<<< HEAD

    @Override
    public Optional<Doctor> findByEmail(String email) {
        return doctorRepository.findByEmail(email);
    }

    @Override
    public Doctor createDoctorFromEvent(DoctorRegistrationEvent event) {
        logger.info("Procesando evento de registro para crear perfil de doctor con userId: {}", event.userId());

        // verificamos idempotencia para no procesar eventos duplicados
        if (doctorRepository.existsByUserId(event.userId())) {
            logger.warn("Se recibió un evento de registro duplicado para el userId: {}. Se ignora el evento.", event.userId());
            return null; // Salimos para no crear un duplicado
        }

        // buscamos la entidad Specialty
        Specialty specialty = specialtyRepository.findById(event.specialtyId())
                .orElseThrow(() -> new EntityNotFoundException("Especialidad no encontrada con id: " + event.specialtyId()));

        // Construimos la nueva entidad Doctor usando el patrón Builder de la entidad
        Doctor newDoctor = Doctor.builder()
                .userId(event.userId())
                .firstName(event.firstName())
                .lastName(event.lastName())
                .email(event.email())
                .specialty(specialty)
                .build();

        // para guardar y devolver la nueva entidad
        Doctor savedDoctor = doctorRepository.save(newDoctor);
        logger.info("Perfil de doctor creado exitosamente con ID: {} para el userId: {}", savedDoctor.getId(), savedDoctor.getUserId());
        return savedDoctor;
    }
}
=======
}
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
