
package com.newsapp.backend.dto;

import com.newsapp.backend.model.Role;

public record AuthResponse(
        String token,
        String name,
        String email,
        Role role
) {}
