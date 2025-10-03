package com.cibertec.authservice.service.impl;

import com.cibertec.authservice.entity.Role;
import com.cibertec.authservice.entity.User;
import com.cibertec.authservice.exception.UserAlreadyExistsException;
import com.cibertec.authservice.repository.RoleRepository;
import com.cibertec.authservice.repository.UserRepository;
import com.cibertec.authservice.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.cibertec.authservice.service.KafkaProducerService;


import java.util.Optional;
import java.util.Set;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private RoleRepository roleRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private KafkaProducerService kafkaProducerService; // <-- CAMBIAR KafkaTemplate por este servicio

    @Override
    public User save(User user) {
        userRepository.findByUsername(user.getUsername()).ifPresent(existingUser -> {
            throw new UserAlreadyExistsException("El nombre de usuario '" + user.getUsername() + "' ya está en uso.");
        });

        String encodedPassword = passwordEncoder.encode(user.getPassword());
        user.setPassword(encodedPassword);

        Role patientRole = roleRepository.findByName("PACIENTE")
                .orElseThrow(() -> new RuntimeException("Error: Rol 'PACIENTE' no encontrado."));
        user.setRoles(Set.of(patientRole));

        user.setEnabled(true);
        user.setAccountNonExpired(true);
        user.setAccountNonLocked(true);
        user.setCredentialsNonExpired(true);

        User newUser = userRepository.save(user);

        // Llamamos al nuevo servicio asíncrono
        String auditMessage = String.format("Nuevo usuario registrado: ID=%d, Username=%s", newUser.getId(), newUser.getUsername());
        kafkaProducerService.sendUserRegistrationEvent(auditMessage); // <-- USAR EL NUEVO SERVICIO

        return newUser;
    }

    @Override
    public Optional<User> findByUsername(String username) {
        return userRepository.findByUsername(username);
    }
}