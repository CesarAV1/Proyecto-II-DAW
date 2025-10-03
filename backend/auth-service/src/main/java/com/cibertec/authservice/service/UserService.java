package com.cibertec.authservice.service;

import com.cibertec.authservice.entity.User;
import java.util.Optional;

public interface UserService {
    User save(User user);
    Optional<User> findByUsername(String username);
}