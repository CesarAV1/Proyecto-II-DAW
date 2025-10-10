package com.cibertec.catalogservice;

import com.cibertec.catalogservice.entity.Doctor;
import com.cibertec.catalogservice.entity.Schedule;
import com.cibertec.catalogservice.entity.Specialty;
import com.cibertec.catalogservice.repository.DoctorRepository;
import com.cibertec.catalogservice.repository.ScheduleRepository;
import com.cibertec.catalogservice.repository.SpecialtyRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalTime;

@Component
public class DataSeeder implements CommandLineRunner {

    private final DoctorRepository doctorRepository;
    private final SpecialtyRepository specialtyRepository;
<<<<<<< HEAD
    private final ScheduleRepository scheduleRepository;
=======
    private final ScheduleRepository scheduleRepository; // Añadir
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562

    public DataSeeder(DoctorRepository doctorRepository, SpecialtyRepository specialtyRepository, ScheduleRepository scheduleRepository) {
        this.doctorRepository = doctorRepository;
        this.specialtyRepository = specialtyRepository;
<<<<<<< HEAD
        this.scheduleRepository = scheduleRepository;
=======
        this.scheduleRepository = scheduleRepository; // Añadir
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
    }

    @Override
    public void run(String... args) throws Exception {
        if (specialtyRepository.count() == 0) {
            // Crear Especialidades
            Specialty cardiologia = specialtyRepository.save(new Specialty(null, "Cardiología"));
            Specialty pediatria = specialtyRepository.save(new Specialty(null, "Pediatría"));

<<<<<<< HEAD
            // --- CORRECCIÓN: Usar el patrón Builder para crear los doctores ---
            Doctor doctorJuan = doctorRepository.save(
                    Doctor.builder()
                            .firstName("Juan")
                            .lastName("Perez")
                            .email("doctor@cibertec.pe")
                            .specialty(cardiologia)
                            .userId(2L) // Asignamos el userId correspondiente del auth-service
                            .build()
            );

            Doctor doctorAna = doctorRepository.save(
                    Doctor.builder()
                            .firstName("Ana")
                            .lastName("Gomez")
                            .email("ana.gomez@cibertec.pe")
                            .specialty(pediatria)
                            .userId(3L)
                            .build()
            );
=======
            // Crear Doctores
            Doctor doctorJuan = doctorRepository.save(new Doctor(null, "Juan", "Perez", cardiologia));
            Doctor doctorAna = doctorRepository.save(new Doctor(null, "Ana", "Gomez", pediatria));
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562

            // Crear Horarios para el Doctor Juan (ID=1)
            scheduleRepository.save(new Schedule(null, 1, LocalTime.of(9, 0), LocalTime.of(12, 0), doctorJuan)); // Lunes
            scheduleRepository.save(new Schedule(null, 3, LocalTime.of(10, 0), LocalTime.of(13, 0), doctorJuan)); // Miércoles
<<<<<<< HEAD
            scheduleRepository.save(new Schedule(null, 5, LocalTime.of(14, 0), LocalTime.of(17, 0), doctorJuan)); // Viernes
=======
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562

            System.out.println(">>> Datos de ejemplo (Especialidades, Doctores y Horarios) creados.");
        }
    }
<<<<<<< HEAD
}
=======
}
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
