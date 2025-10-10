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
<<<<<<< HEAD
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;
=======
import java.util.List;
import java.util.Optional;
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562

@Service
public class AppointmentServiceImpl implements AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;
<<<<<<< HEAD
    @Autowired
    private CatalogClient catalogClient;
    @Autowired
    private RabbitTemplate rabbitTemplate;
    @Value("${rabbitmq.exchange.name}")
    private String exchangeName;
=======

    @Autowired
    private CatalogClient catalogClient;

    @Autowired
    private RabbitTemplate rabbitTemplate;

    @Value("${rabbitmq.exchange.name}")
    private String exchangeName;

>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
    @Value("${rabbitmq.routing-key.name}")
    private String routingKey;

    @Override
<<<<<<< HEAD
    public Appointment save(Appointment appointment) {
        if (appointment.getId() == null) {
            appointmentRepository.findByDoctorIdAndDateAndTime(
                    appointment.getDoctorId(),
                    appointment.getDate(),
                    appointment.getTime()
            ).ifPresent(existingAppointment -> {
                throw new RuntimeException("Error: El horario seleccionado ya no está disponible.");
            });
        } else {
            appointmentRepository.findByDoctorIdAndDateAndTimeAndIdNot(
                    appointment.getDoctorId(),
                    appointment.getDate(),
                    appointment.getTime(),
                    appointment.getId()
            ).ifPresent(conflictingAppointment -> {
                throw new RuntimeException("Error: El nuevo horario seleccionado ya está ocupado por otra cita.");
            });
        }

=======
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
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
        catalogClient.findDoctorById(appointment.getDoctorId())
                .orElseThrow(() -> new RuntimeException("Error: El doctor con ID " + appointment.getDoctorId() + " no existe."));
        catalogClient.findSpecialtyById(appointment.getSpecialtyId())
                .orElseThrow(() -> new RuntimeException("Error: La especialidad con ID " + appointment.getSpecialtyId() + " no existe."));

<<<<<<< HEAD
        List<ScheduleDto> doctorSchedules = catalogClient.findSchedulesByDoctorId(appointment.getDoctorId());
        boolean isAvailable = isWithinSchedule(appointment, doctorSchedules);
=======
        // Validación 2: Verificar la disponibilidad de horario
        List<ScheduleDto> doctorSchedules = catalogClient.findSchedulesByDoctorId(appointment.getDoctorId());
        boolean isAvailable = isWithinSchedule(appointment, doctorSchedules);

>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
        if (!isAvailable) {
            throw new RuntimeException("Error: El doctor no está disponible en la fecha y hora seleccionadas.");
        }

<<<<<<< HEAD
        Appointment savedAppointment = appointmentRepository.save(appointment);

        if (appointment.getId() == null) {
            String message = "Nueva cita creada con ID: " + savedAppointment.getId() + " para el paciente ID: " + savedAppointment.getPatientId();
            rabbitTemplate.convertAndSend(exchangeName, routingKey, message);
        }

        return savedAppointment;
    }

    @Override
    public List<String> findAvailableTimeSlots(Integer doctorId, LocalDate date) {
        List<ScheduleDto> workSchedules = catalogClient.findSchedulesByDoctorId(doctorId);
        List<Appointment> bookedAppointments = appointmentRepository.findByDoctorIdAndDate(doctorId, date);
        Set<LocalTime> bookedTimes = bookedAppointments.stream()
                .map(Appointment::getTime)
                .collect(Collectors.toSet());

        List<String> availableSlots = new ArrayList<>();
        int dayOfWeekValue = date.getDayOfWeek().getValue();
        final int appointmentDuration = 30;
        DateTimeFormatter timeFormatter = DateTimeFormatter.ofPattern("HH:mm");

        workSchedules.stream()
                .filter(schedule -> schedule.dayOfWeek().equals(dayOfWeekValue))
                .forEach(schedule -> {
                    LocalTime currentTime = schedule.startTime();
                    while (currentTime.isBefore(schedule.endTime())) {
                        if (!bookedTimes.contains(currentTime)) {
                            availableSlots.add(currentTime.format(timeFormatter));
                        }
                        currentTime = currentTime.plusMinutes(appointmentDuration);
                    }
                });

        return availableSlots;
=======
        // Si todas las validaciones pasan, se guarda la cita
        Appointment newAppointment = appointmentRepository.save(appointment);

        // Enviar el evento a RabbitMQ después de guardar
        String message = "Nueva cita creada con ID: " + newAppointment.getId() + " para el paciente ID: " + newAppointment.getPatientId();
        rabbitTemplate.convertAndSend(exchangeName, routingKey, message);

        return newAppointment;
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
    }

    private boolean isWithinSchedule(Appointment appointment, List<ScheduleDto> schedules) {
        DayOfWeek appointmentDay = appointment.getDate().getDayOfWeek();
        int dayOfWeekValue = appointmentDay.getValue();
<<<<<<< HEAD
        return schedules.stream().anyMatch(schedule ->
                schedule.dayOfWeek().equals(dayOfWeekValue) &&
                        !appointment.getTime().isBefore(schedule.startTime()) &&
                        appointment.getTime().isBefore(schedule.endTime())
=======

        return schedules.stream().anyMatch(schedule ->
                schedule.dayOfWeek().equals(dayOfWeekValue) &&
                        !appointment.getTime().isBefore(schedule.startTime()) &&
                        !appointment.getTime().isAfter(schedule.endTime())
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
        );
    }

    @Override
<<<<<<< HEAD
    public List<Appointment> findAll() { return appointmentRepository.findAll(); }

    @Override
    public Optional<Appointment> findById(Integer id) { return appointmentRepository.findById(id); }

    @Override
    public void deleteById(Integer id) { appointmentRepository.deleteById(id); }

    @Override
    public List<Appointment> findByPatientId(Integer patientId) { return appointmentRepository.findByPatientId(patientId); }

    @Override
    public List<Appointment> findByDoctorId(Integer doctorId) { return appointmentRepository.findByDoctorId(doctorId); }

    @Override
    public List<Appointment> findByDoctorIdAndDate(Integer doctorId, LocalDate date) {
        return appointmentRepository.findByDoctorIdAndDate(doctorId, date);
    }

    @Override
    public List<Appointment> findByDate(LocalDate date) {
        return appointmentRepository.findByDate(date);
    }
}
=======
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
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
