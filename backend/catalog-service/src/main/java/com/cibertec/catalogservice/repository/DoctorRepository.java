package com.cibertec.catalogservice.repository;

import com.cibertec.catalogservice.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Integer> {

    List<Doctor> findBySpecialtyId(Integer specialtyId);

    Optional<Doctor> findByEmail(String email);

    boolean existsByUserId(Long userId);
}
