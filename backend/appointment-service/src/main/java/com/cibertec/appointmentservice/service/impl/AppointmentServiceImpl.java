package com.cibertec.appointmentservice.service.impl;

import com.cibertec.appointmentservice.client.CatalogClient;
import com.cibertec.appointmentservice.dto.ScheduleDto;
import com.cibertec.appointmentservice.entity.Appointment;
import com.cibertec.appointmentservice.repository.AppointmentRepository;
import com.cibertec.appointmentservice.service.AppointmentService;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.util.List;
import java.util.Optional;

@Service
public class AppointmentServiceImpl implements AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private CatalogClient catalogClient;

    @Autowired
    private RabbitTemplate rabbitTemplate;

    @Value("${rabbitmq.exchange.name}")
    private String exchangeName;

    @Value("${rabbitmq.routing-key.name}")
    private String routingKey;

    @Override
    public List<Appointment> findAll() {
        return appointmentRepository.findAll();
    }

    @Override
    public Optional<Appointment> findById(Integer id) {
        return appointmentRepository.findById(id);
    }

    @Override
    public Appointment save(Appointment appointment) {
        // Validación 1: Verificar que el Doctor y la Especialidad existan
        catalogClient.findDoctorById(appointment.getDoctorId())
                .orElseThrow(() -> new RuntimeException("Error: El doctor con ID " + appointment.getDoctorId() + " no existe."));
        catalogClient.findSpecialtyById(appointment.getSpecialtyId())
                .orElseThrow(() -> new RuntimeException("Error: La especialidad con ID " + appointment.getSpecialtyId() + " no existe."));

        // Validación 2: Verificar la disponibilidad de horario
        List<ScheduleDto> doctorSchedules = catalogClient.findSchedulesByDoctorId(appointment.getDoctorId());
        boolean isAvailable = isWithinSchedule(appointment, doctorSchedules);

        if (!isAvailable) {
            throw new RuntimeException("Error: El doctor no está disponible en la fecha y hora seleccionadas.");
        }

        // Si todas las validaciones pasan, se guarda la cita
        Appointment newAppointment = appointmentRepository.save(appointment);

        // Enviar el evento a RabbitMQ después de guardar
        String message = "Nueva cita creada con ID: " + newAppointment.getId() + " para el paciente ID: " + newAppointment.getPatientId();
        rabbitTemplate.convertAndSend(exchangeName, routingKey, message);

        return newAppointment;
    }

    private boolean isWithinSchedule(Appointment appointment, List<ScheduleDto> schedules) {
        DayOfWeek appointmentDay = appointment.getDate().getDayOfWeek();
        int dayOfWeekValue = appointmentDay.getValue();

        return schedules.stream().anyMatch(schedule ->
                schedule.dayOfWeek().equals(dayOfWeekValue) &&
                        !appointment.getTime().isBefore(schedule.startTime()) &&
                        !appointment.getTime().isAfter(schedule.endTime())
        );
    }

    @Override
    public void deleteById(Integer id) {
        appointmentRepository.deleteById(id);
    }

    @Override
    public List<Appointment> findByPatientId(Integer patientId) {
        return appointmentRepository.findByPatientId(patientId);
    }

    @Override
    public List<Appointment> findByDoctorId(Integer doctorId) {
        return appointmentRepository.findByDoctorId(doctorId);
    }
}
