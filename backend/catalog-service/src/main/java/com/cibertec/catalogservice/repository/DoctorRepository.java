package com.cibertec.catalogservice.repository;

import com.cibertec.catalogservice.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
<<<<<<< HEAD
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Integer> {

    List<Doctor> findBySpecialtyId(Integer specialtyId);

    Optional<Doctor> findByEmail(String email);

    boolean existsByUserId(Long userId);
}
=======
import java.util.List;

public interface DoctorRepository extends JpaRepository<Doctor, Integer> {

    List<Doctor> findBySpecialtyId(Integer specialtyId);
}
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
