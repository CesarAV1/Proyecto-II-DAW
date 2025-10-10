package com.cibertec.appointmentservice.entity;

<<<<<<< HEAD
import com.fasterxml.jackson.annotation.JsonFormat;
=======
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "appointments")
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "patient_id", nullable = false)
    private Integer patientId;

    @Column(name = "doctor_id", nullable = false)
    private Integer doctorId;

    @Column(name = "specialty_id", nullable = false)
    private Integer specialtyId;

    @Column(nullable = false)
<<<<<<< HEAD
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate date;

    @Column(nullable = false)
    @JsonFormat(pattern = "HH:mm:ss")
=======
    private LocalDate date;

    @Column(nullable = false)
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
    private LocalTime time;

    @Column(length = 20, nullable = false)
    private String status;
<<<<<<< HEAD
}
=======
}
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
