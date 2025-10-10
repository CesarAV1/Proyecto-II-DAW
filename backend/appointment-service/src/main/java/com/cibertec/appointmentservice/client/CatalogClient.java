package com.cibertec.appointmentservice.client;

import com.cibertec.appointmentservice.dto.DoctorDto;
import com.cibertec.appointmentservice.dto.ScheduleDto;
import com.cibertec.appointmentservice.dto.SpecialtyDto;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import io.github.resilience4j.retry.annotation.Retry;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

@FeignClient(name = "CATALOG-SERVICE")
public interface CatalogClient {

    @Retry(name = "catalog")
    @CircuitBreaker(name = "catalog", fallbackMethod = "fallbackFindDoctorById")
    @GetMapping("/doctors/{id}")
    Optional<DoctorDto> findDoctorById(@PathVariable("id") Integer id);

    @Retry(name = "catalog")
    @CircuitBreaker(name = "catalog", fallbackMethod = "fallbackFindSpecialtyById")
    @GetMapping("/specialties/{id}")
    Optional<SpecialtyDto> findSpecialtyById(@PathVariable("id") Integer id);

    @Retry(name = "catalog")
    @CircuitBreaker(name = "catalog", fallbackMethod = "fallbackFindSchedulesByDoctorId")
    @GetMapping("/schedules/doctor/{doctorId}")
    List<ScheduleDto> findSchedulesByDoctorId(@PathVariable("doctorId") Integer doctorId);

<<<<<<< HEAD
=======
    // --- Métodos de Fallback ---
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
    default Optional<DoctorDto> fallbackFindDoctorById(Integer id, Throwable t) {
        return Optional.empty();
    }

    default Optional<SpecialtyDto> fallbackFindSpecialtyById(Integer id, Throwable t) {
        return Optional.empty();
    }

    default List<ScheduleDto> fallbackFindSchedulesByDoctorId(Integer doctorId, Throwable t) {
        return Collections.emptyList();
    }
<<<<<<< HEAD
}
=======
}
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
