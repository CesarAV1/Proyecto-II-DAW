package com.cibertec.authservice.controller;

import com.cibertec.authservice.dto.AuthResponse;
<<<<<<< HEAD
import com.cibertec.authservice.dto.DoctorRegistrationRequest;
import com.cibertec.authservice.dto.LoginRequest;
import com.cibertec.authservice.entity.User;
import com.cibertec.authservice.service.JwtService;
import com.cibertec.authservice.service.UserService;
=======
import com.cibertec.authservice.dto.LoginRequest;
import com.cibertec.authservice.entity.User;

import com.cibertec.authservice.service.JwtService;
import com.cibertec.authservice.service.UserService;

>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

<<<<<<< HEAD
@RestController
@RequestMapping("")
=======

@RestController
@RequestMapping("/auth")
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
public class AuthController {

    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthController(UserService userService, AuthenticationManager authenticationManager, JwtService jwtService) {
        this.userService = userService;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<User> register(@RequestBody User user) {
        User newUser = userService.save(user);
        return new ResponseEntity<>(newUser, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.username(), loginRequest.password())
        );
<<<<<<< HEAD
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        String token = jwtService.generateToken(userDetails);
        return ResponseEntity.ok(new AuthResponse(token));
    }

    @PostMapping("/register/doctor")
    public ResponseEntity<User> registerDoctor(@RequestBody DoctorRegistrationRequest request) {
        User newDoctorUser = userService.saveDoctor(request);
        return new ResponseEntity<>(newDoctorUser, HttpStatus.CREATED);
    }
=======

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        String token = jwtService.generateToken(userDetails);

        return ResponseEntity.ok(new AuthResponse(token));
    }
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
}