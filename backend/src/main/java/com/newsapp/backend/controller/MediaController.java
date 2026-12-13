package com.newsapp.backend.controller;

import com.newsapp.backend.dto.UploadResponse;
import com.newsapp.backend.service.MediaService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/admin/media")
@RequiredArgsConstructor
public class MediaController {
    private final MediaService media;

    @PostMapping("/upload")
    public UploadResponse upload(@RequestParam("file") MultipartFile file) {
        return media.store(file);
    }
}