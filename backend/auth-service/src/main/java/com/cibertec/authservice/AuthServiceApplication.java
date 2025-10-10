package com.cibertec.authservice;

import com.cibertec.authservice.entity.Role;
import com.cibertec.authservice.entity.User;
import com.cibertec.authservice.repository.RoleRepository;
import com.cibertec.authservice.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;
<<<<<<< HEAD
import org.springframework.security.crypto.password.PasswordEncoder;
import java.util.Set;

=======
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Set;

@EnableAsync
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
@EnableDiscoveryClient
@SpringBootApplication
public class AuthServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(AuthServiceApplication.class, args);
	}

	@Bean
	CommandLineRunner run(RoleRepository roleRepository, UserRepository userRepository, PasswordEncoder passwordEncoder) {
		return args -> {
<<<<<<< HEAD
			if (roleRepository.findByName("ROLE_ADMIN").isPresent()) {
				return;
			}


			Role adminRole = roleRepository.save(new Role(null, "ROLE_ADMIN"));
			Role doctorRole = roleRepository.save(new Role(null, "ROLE_MEDICO"));
			roleRepository.save(new Role(null, "ROLE_PACIENTE"));

			// --- Creamos Usuario Administrador ---
			User adminUser = User.builder()
					.username("admin@cibertec.pe")
					.password(passwordEncoder.encode("admin123"))
					.firstName("Admin")
					.lastName("User")
					.email("admin@cibertec.pe")
=======
			if (roleRepository.findByName("ADMIN").isPresent()) {
				return; // Si ya existe el rol ADMIN, no hacer nada.
			}

			// Crear Roles
			Role adminRole = roleRepository.save(new Role(null, "ADMIN"));
			roleRepository.save(new Role(null, "MEDICO"));
			roleRepository.save(new Role(null, "PACIENTE"));

			// Crear Usuario Administrador
			User adminUser = User.builder()
					.username("admin")
					.password(passwordEncoder.encode("admin123"))
					.firstName("Admin")
					.lastName("User")
					.email("admin@cibertec.edu.pe")
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
					.enabled(true)
					.accountNonLocked(true)
					.accountNonExpired(true)
					.credentialsNonExpired(true)
					.roles(Set.of(adminRole))
					.build();
			userRepository.save(adminUser);
<<<<<<< HEAD

			// --- Creamos Usuario Médico ---
			User doctorUser = User.builder()
					.username("doctor@cibertec.pe")
					.password(passwordEncoder.encode("doctor123"))
					.firstName("Juan")
					.lastName("Perez")
					.email("doctor@cibertec.pe")
					.enabled(true)
					.accountNonLocked(true)
					.accountNonExpired(true)
					.credentialsNonExpired(true)
					.roles(Set.of(doctorRole))
					.build();
			userRepository.save(doctorUser);
=======
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
		};
	}
}