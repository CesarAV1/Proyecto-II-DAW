package com.cibertec.catalogservice.service.impl;

import com.cibertec.catalogservice.entity.Specialty;
import com.cibertec.catalogservice.repository.SpecialtyRepository;
import com.cibertec.catalogservice.service.SpecialtyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class SpecialtyServiceImpl implements SpecialtyService {

    @Autowired
    private SpecialtyRepository specialtyRepository;

    @Override
    public List<Specialty> findAll() {
        return specialtyRepository.findAll();
    }

    @Override
    public Optional<Specialty> findById(Integer id) {
        return specialtyRepository.findById(id);
    }

    @Override
    public Specialty save(Specialty specialty) {
        return specialtyRepository.save(specialty);
    }

    @Override
    public void deleteById(Integer id) {
        specialtyRepository.deleteById(id);
    }
}