
package com.newsapp.backend.dto;

import com.newsapp.backend.model.Role;
import jakarta.validation.constraints.*;

public record CreateUserRequest(
        @NotBlank String name,
        @Email @NotBlank String email,
        @Size(min = 8) String password,
        @NotNull Role role
) {}
