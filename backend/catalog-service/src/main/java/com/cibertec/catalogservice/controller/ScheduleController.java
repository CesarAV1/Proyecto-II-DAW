package com.cibertec.catalogservice.controller;

import com.cibertec.catalogservice.entity.Schedule;
import com.cibertec.catalogservice.service.ScheduleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/schedules")
public class ScheduleController {

    @Autowired
    private ScheduleService scheduleService;

    @GetMapping
    public ResponseEntity<List<Schedule>> listAll() {
        List<Schedule> schedules = scheduleService.findAll();
        if (schedules.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(schedules);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Schedule> getById(@PathVariable("id") Integer id) {
        return scheduleService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

<<<<<<< HEAD
    // prueba inicial que devolvía 204 No Content si la lista estaba vacía
=======
    // Versión original que devolvía 204 No Content si la lista estaba vacía
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
    /*@GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<Schedule>> listByDoctorId(@PathVariable("doctorId") Integer doctorId) {
        List<Schedule> schedules = scheduleService.findByDoctorId(doctorId);
        if (schedules.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(schedules);
    }*/

    // Modificación para devolver siempre la lista, incluso si está vacía
    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<Schedule>> listByDoctorId(@PathVariable("doctorId") Integer doctorId) {
        List<Schedule> schedules = scheduleService.findByDoctorId(doctorId);
        return ResponseEntity.ok(schedules);
    }

    @PostMapping
    public ResponseEntity<Schedule> create(@RequestBody Schedule schedule) {
        Schedule newSchedule = scheduleService.save(schedule);
        return ResponseEntity.status(HttpStatus.CREATED).body(newSchedule);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Schedule> update(@PathVariable("id") Integer id, @RequestBody Schedule schedule) {
        return scheduleService.findById(id)
                .map(existingSchedule -> {
                    schedule.setId(id);
                    Schedule updatedSchedule = scheduleService.save(schedule);
                    return ResponseEntity.ok(updatedSchedule);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable("id") Integer id) {
        return scheduleService.findById(id)
                .map(schedule -> {
                    scheduleService.deleteById(id);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}