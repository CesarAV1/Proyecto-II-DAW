package com.cibertec.catalogservice.repository;

import com.cibertec.catalogservice.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DoctorRepository extends JpaRepository<Doctor, Integer> {

    List<Doctor> findBySpecialtyId(Integer specialtyId);
}