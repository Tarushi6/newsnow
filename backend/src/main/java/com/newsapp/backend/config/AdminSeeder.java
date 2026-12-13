
package com.newsapp.backend.config;

import com.newsapp.backend.model.*;
import com.newsapp.backend.repository.UserRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminSeeder {

    @Bean
    CommandLineRunner seedAdmin(
            UserRepository users,
            PasswordEncoder encoder,
            @Value("${app.admin.email}") String email,
            @Value("${app.admin.password}") String password) {

        return args -> {

            String adminEmail = email.trim().toLowerCase();

            if (users.existsByEmail(adminEmail)) {
                return;
            }

            User admin = new User();

            admin.setName("Admin");
            admin.setEmail(adminEmail);
            admin.setPasswordHash(encoder.encode(password));
            admin.setRole(Role.ADMIN);

            users.save(admin);
        };
    }
}
