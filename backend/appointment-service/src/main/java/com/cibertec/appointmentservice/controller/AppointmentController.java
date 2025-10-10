package com.cibertec.appointmentservice.controller;

import com.cibertec.appointmentservice.entity.Appointment;
import com.cibertec.appointmentservice.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
<<<<<<< HEAD
import org.springframework.format.annotation.DateTimeFormat;
=======
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

<<<<<<< HEAD
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("")
=======
import java.util.List;

@RestController
@RequestMapping("/appointments")
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
public class AppointmentController {

    @Autowired
    private AppointmentService appointmentService;

<<<<<<< HEAD
    @GetMapping("/available-slots")
    public ResponseEntity<List<String>> getAvailableTimeSlots(
            @RequestParam("doctorId") Integer doctorId,
            @RequestParam("date") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {

        List<String> availableSlots = appointmentService.findAvailableTimeSlots(doctorId, date);
        return ResponseEntity.ok(availableSlots);
    }

    @GetMapping("/doctor/{doctorId}/by-date")
    public ResponseEntity<List<Appointment>> getDoctorAppointmentsByDate(
            @PathVariable("doctorId") Integer doctorId,
            @RequestParam("date") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return ResponseEntity.ok(appointmentService.findByDoctorIdAndDate(doctorId, date));
    }

    @GetMapping("/by-date")
    public ResponseEntity<List<Appointment>> getAppointmentsByDate(
            @RequestParam("date") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return ResponseEntity.ok(appointmentService.findByDate(date));
    }

=======
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
    @GetMapping
    public ResponseEntity<List<Appointment>> listAll() {
        return ResponseEntity.ok(appointmentService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Appointment> getById(@PathVariable("id") Integer id) {
        return appointmentService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Appointment>> listByPatientId(@PathVariable("patientId") Integer patientId) {
        return ResponseEntity.ok(appointmentService.findByPatientId(patientId));
    }

    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<Appointment>> listByDoctorId(@PathVariable("doctorId") Integer doctorId) {
        return ResponseEntity.ok(appointmentService.findByDoctorId(doctorId));
    }

    @PostMapping
    public ResponseEntity<Appointment> create(@RequestBody Appointment appointment) {
        return ResponseEntity.status(HttpStatus.CREATED).body(appointmentService.save(appointment));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Appointment> update(@PathVariable("id") Integer id, @RequestBody Appointment appointment) {
        return appointmentService.findById(id)
                .map(existingAppointment -> {
                    appointment.setId(id);
                    return ResponseEntity.ok(appointmentService.save(appointment));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable("id") Integer id) {
        return appointmentService.findById(id)
                .map(appointment -> {
                    appointmentService.deleteById(id);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
<<<<<<< HEAD
}
=======
}
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
