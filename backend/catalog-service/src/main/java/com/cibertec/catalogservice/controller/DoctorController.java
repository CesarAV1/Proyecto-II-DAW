package com.cibertec.catalogservice.controller;

import com.cibertec.catalogservice.entity.Doctor;
import com.cibertec.catalogservice.service.DoctorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/doctors")
public class DoctorController {

    @Autowired
    private DoctorService doctorService;

    @GetMapping
    public ResponseEntity<List<Doctor>> listAll() {
        List<Doctor> doctors = doctorService.findAll();
        if (doctors.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(doctors);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Doctor> getById(@PathVariable("id") Integer id) {
        return doctorService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

<<<<<<< HEAD
    @GetMapping("/by-email/{email}")
    public ResponseEntity<Doctor> findByEmail(@PathVariable("email") String email) {
        return doctorService.findByEmail(email)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

=======
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
    @GetMapping("/specialty/{specialtyId}")
    public ResponseEntity<List<Doctor>> listBySpecialty(@PathVariable("specialtyId") Integer specialtyId) {
        List<Doctor> doctors = doctorService.findBySpecialtyId(specialtyId);
        if (doctors.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(doctors);
    }

    @PostMapping
    public ResponseEntity<Doctor> create(@RequestBody Doctor doctor) {
        Doctor newDoctor = doctorService.save(doctor);
        return ResponseEntity.status(HttpStatus.CREATED).body(newDoctor);
    }

    @PutMapping("/{id}")
<<<<<<< HEAD
    public ResponseEntity<Doctor> update(@PathVariable("id") Integer id, @RequestBody Doctor doctorDetails) {
        return doctorService.update(id, doctorDetails)
                .map(updatedDoctor -> ResponseEntity.ok(updatedDoctor))
=======
    public ResponseEntity<Doctor> update(@PathVariable("id") Integer id, @RequestBody Doctor doctor) {
        return doctorService.findById(id)
                .map(existingDoctor -> {
                    doctor.setId(id);
                    Doctor updatedDoctor = doctorService.save(doctor);
                    return ResponseEntity.ok(updatedDoctor);
                })
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable("id") Integer id) {
        return doctorService.findById(id)
                .map(doctor -> {
                    doctorService.deleteById(id);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
<<<<<<< HEAD


=======
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
}