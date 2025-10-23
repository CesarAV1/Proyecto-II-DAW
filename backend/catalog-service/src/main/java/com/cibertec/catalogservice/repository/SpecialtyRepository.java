package com.cibertec.catalogservice.repository;

import com.cibertec.catalogservice.entity.Specialty;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SpecialtyRepository extends JpaRepository<Specialty, Integer> {
}