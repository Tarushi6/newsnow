package com.newsapp.backend.dto;

import java.util.List;

public record CommentPage(List<CommentResponse> content, boolean hasMore, long total) {}