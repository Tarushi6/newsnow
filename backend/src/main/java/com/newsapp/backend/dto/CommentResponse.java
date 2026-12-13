package com.newsapp.backend.dto;

import com.newsapp.backend.model.Comment;
import java.time.Instant;

public record CommentResponse(Long id, String author, String body, Instant createdAt, boolean mine) {

    public static CommentResponse from(Comment c, String viewerEmail) {
        boolean mine = viewerEmail != null && viewerEmail.equalsIgnoreCase(c.getUser().getEmail());
        return new CommentResponse(c.getId(), c.getUser().getName(), c.getBody(), c.getCreatedAt(), mine);
    }
}