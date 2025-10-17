package com.cibertec.catalogservice.service;

import com.cibertec.catalogservice.entity.Specialty;

import java.util.List;
import java.util.Optional;

public interface SpecialtyService {
    List<Specialty> findAll();// lista de especialidades
    Optional<Specialty> findById(Integer id);
    Specialty save(Specialty specialty);
    void deleteById(Integer id);

}
