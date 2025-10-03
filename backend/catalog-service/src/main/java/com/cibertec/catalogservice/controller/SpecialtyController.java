package com.cibertec.catalogservice.controller;

import com.cibertec.catalogservice.entity.Specialty;
import com.cibertec.catalogservice.service.SpecialtyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/specialties")
public class SpecialtyController {

    @Autowired
    private SpecialtyService specialtyService;

    @GetMapping
    public ResponseEntity<List<Specialty>> listAll() {
        List<Specialty> specialties = specialtyService.findAll();
        if (specialties.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(specialties);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Specialty> getById(@PathVariable("id") Integer id) {
        return specialtyService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Specialty> create(@RequestBody Specialty specialty) {
        Specialty newSpecialty = specialtyService.save(specialty);
        return ResponseEntity.status(201).body(newSpecialty);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Specialty> update(@PathVariable("id") Integer id, @RequestBody Specialty specialty) {
        return specialtyService.findById(id)
                .map(existingSpecialty -> {
                    specialty.setId(id);
                    Specialty updatedSpecialty = specialtyService.save(specialty);
                    return ResponseEntity.ok(updatedSpecialty);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable("id") Integer id) {
        return specialtyService.findById(id)
                .map(specialty -> {
                    specialtyService.deleteById(id);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}