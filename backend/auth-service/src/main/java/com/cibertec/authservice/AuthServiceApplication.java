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
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Set;

@EnableAsync
@EnableDiscoveryClient
@SpringBootApplication
public class AuthServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(AuthServiceApplication.class, args);
	}

	@Bean
	CommandLineRunner run(RoleRepository roleRepository, UserRepository userRepository, PasswordEncoder passwordEncoder) {
		return args -> {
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
					.enabled(true)
					.accountNonLocked(true)
					.accountNonExpired(true)
					.credentialsNonExpired(true)
					.roles(Set.of(adminRole))
					.build();
			userRepository.save(adminUser);
		};
	}
}