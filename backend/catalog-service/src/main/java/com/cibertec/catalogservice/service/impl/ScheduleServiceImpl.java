package com.cibertec.catalogservice.service.impl;

import com.cibertec.catalogservice.entity.Schedule;
import com.cibertec.catalogservice.repository.ScheduleRepository;
import com.cibertec.catalogservice.service.ScheduleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ScheduleServiceImpl implements ScheduleService {

    @Autowired
    private ScheduleRepository scheduleRepository;

    @Override
    public List<Schedule> findAll() {
        return scheduleRepository.findAll();
    }

    @Override
    public Optional<Schedule> findById(Integer id) {
        return scheduleRepository.findById(id);
    }

    @Override
    public Schedule save(Schedule schedule) {
        return scheduleRepository.save(schedule);
    }

    @Override
    public void deleteById(Integer id) {
        scheduleRepository.deleteById(id);
    }

    @Override
    public List<Schedule> findByDoctorId(Integer doctorId) {
        return scheduleRepository.findByDoctorId(doctorId);
    }
}