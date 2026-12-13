
package com.newsapp.backend.controller;

import com.newsapp.backend.dto.*;
import com.newsapp.backend.model.User;
import com.newsapp.backend.repository.UserRepository;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
public class AdminUserController {

    private final UserRepository users;
    private final PasswordEncoder encoder;

    @PostMapping
    public UserResponse create(@Valid @RequestBody CreateUserRequest req) {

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
        u.setRole(req.role());

        return UserResponse.from(users.save(u));
    }
}
