
package com.newsapp.backend.controller;

import com.newsapp.backend.dto.*;
import com.newsapp.backend.model.*;
import com.newsapp.backend.repository.UserRepository;
import com.newsapp.backend.security.JwtService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest req) {

        User user = users.findByEmail(req.email().trim().toLowerCase())
                .filter(u -> encoder.matches(
                        req.password(), u.getPasswordHash()
                ))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Invalid email or password"
                ));

        return new AuthResponse(
                jwt.generate(user),
                user.getName(),
                user.getEmail(),
                user.getRole()
        );
    }

    @PostMapping("/register")
    public AuthResponse register(@Valid @RequestBody RegisterRequest req) {

        String email = req.email().trim().toLowerCase();

        if (users.existsByEmail(email)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already registered"
            );
        }

        User u = new User();

        u.setName(req.name());
        u.setEmail(email);
        u.setPasswordHash(encoder.encode(req.password()));
        u.setRole(Role.READER);

        users.save(u);

        return new AuthResponse(
                jwt.generate(u),
                u.getName(),
                u.getEmail(),
                u.getRole()
        );
    }
}
