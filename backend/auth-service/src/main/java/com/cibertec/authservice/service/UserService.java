package com.cibertec.authservice.service;

import com.cibertec.authservice.dto.DoctorRegistrationRequest;
import com.cibertec.authservice.dto.UserStatusUpdateDto;
import com.cibertec.authservice.dto.UserUpdateDto;
import com.cibertec.authservice.entity.User;

import java.util.List;
import java.util.Optional;

public interface UserService {
    User save(User user); // registra un nuevo usuario
    Optional<User> findByUsername(String username); // busca un usuario por su nombre de usuario
    Optional<User> findById(Integer id); // busca un usuario por su ID
    List<User> findAll(); // lista todos los usuarios registrados
    Optional<User> update(Integer id, UserUpdateDto userUpdateDto); // actualiza los datos de un usuario existente
    Optional<User> updateStatus(Integer id, UserStatusUpdateDto userStatusUpdateDto); // actualiza el estado (habilitado/deshabilitado) de un usuario
    User saveDoctor(DoctorRegistrationRequest request);
}