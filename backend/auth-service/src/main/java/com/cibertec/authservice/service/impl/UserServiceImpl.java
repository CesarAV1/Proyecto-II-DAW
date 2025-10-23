package com.cibertec.authservice.service.impl;

import com.cibertec.authservice.dto.DoctorRegistrationRequest;
import com.cibertec.authservice.dto.UserStatusUpdateDto;
import com.cibertec.authservice.dto.UserUpdateDto;
import com.cibertec.authservice.entity.Role;
import com.cibertec.authservice.entity.User;
import com.cibertec.authservice.exception.UserAlreadyExistsException;
import com.cibertec.authservice.repository.RoleRepository;
import com.cibertec.authservice.repository.UserRepository;
import com.cibertec.authservice.service.KafkaProducerService;
import com.cibertec.authservice.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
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
    private KafkaProducerService kafkaProducerService;

    @Override
    public User save(User user) {
        userRepository.findByUsername(user.getUsername()).ifPresent(existingUser -> {
            throw new UserAlreadyExistsException("El nombre de usuario '" + user.getUsername() + "' ya está en uso.");
        });
        String encodedPassword = passwordEncoder.encode(user.getPassword());
        user.setPassword(encodedPassword);

        Role patientRole = roleRepository.findByName("ROLE_PACIENTE")
                .orElseThrow(() -> new RuntimeException("Error: Rol 'ROLE_PACIENTE' no encontrado."));
        user.setRoles(Set.of(patientRole));
        user.setEnabled(true);
        user.setAccountNonExpired(true);
        user.setAccountNonLocked(true);
        user.setCredentialsNonExpired(true);

        User newUser = userRepository.save(user);

        String auditMessage = String.format("Nuevo usuario registrado: ID=%d, Username=%s", newUser.getId(), newUser.getUsername());
        kafkaProducerService.sendUserRegistrationEvent(auditMessage);

        return newUser;
    }

    @Override
    public User saveDoctor(DoctorRegistrationRequest request) {
        userRepository.findByUsername(request.email()).ifPresent(existingUser -> {
            throw new UserAlreadyExistsException("El email '" + request.email() + "' ya está registrado.");
        });

        Role doctorRole = roleRepository.findByName("ROLE_MEDICO")
                .orElseThrow(() -> new RuntimeException("Error: Rol 'ROLE_MEDICO' no encontrado. Asegúrese de que exista en la base de datos."));

        User newUser = User.builder()
                .firstName(request.firstName())
                .lastName(request.lastName())
                .email(request.email())
                .username(request.email()) // Usamos el email como username para consistencia
                .password(passwordEncoder.encode(request.password()))
                .roles(Set.of(doctorRole))
                .enabled(true)
                .accountNonExpired(true)
                .accountNonLocked(true)
                .credentialsNonExpired(true)
                .build();

        User savedUser = userRepository.save(newUser);

        kafkaProducerService.sendDoctorRegistrationEvent(savedUser, request.specialtyId());

        return savedUser;
    }

    @Override
    public Optional<User> findByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    @Override
    public Optional<User> findById(Integer id) {
        return userRepository.findById(id);
    }

    @Override
    public List<User> findAll() {
        return userRepository.findAll();
    }

    @Override
    public Optional<User> update(Integer id, UserUpdateDto userUpdateDto) {
        return userRepository.findById(id).map(user -> {
            user.setFirstName(userUpdateDto.firstName());
            user.setLastName(userUpdateDto.lastName());
            user.setEmail(userUpdateDto.email());
            user.setUsername(userUpdateDto.email());
            return userRepository.save(user);
        });
    }

    @Override
    public Optional<User> updateStatus(Integer id, UserStatusUpdateDto userStatusUpdateDto) {
        return userRepository.findById(id).map(user -> {
            user.setEnabled(userStatusUpdateDto.enabled());
            return userRepository.save(user);
        });
    }
}