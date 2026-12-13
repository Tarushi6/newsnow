package com.newsapp.backend.service;

import com.newsapp.backend.dto.UploadResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.UUID;

@Service
public class MediaService {
    private static final long MAX_BYTES = 5L * 1024 * 1024;

    private final Path dir;
    private final String publicUrl;

    public MediaService(@Value("${app.media.dir}") String dir,
                        @Value("${app.media.public-url}") String publicUrl) throws IOException {
        this.dir = Path.of(dir).toAbsolutePath().normalize();
        Files.createDirectories(this.dir);
        this.publicUrl = publicUrl.endsWith("/")
                ? publicUrl.substring(0, publicUrl.length() - 1) : publicUrl;
    }

    public Path directory() {
        return dir;
    }

    public UploadResponse store(MultipartFile file) {
        if (file == null || file.isEmpty()) throw bad("No file uploaded");
        if (file.getSize() > MAX_BYTES) throw bad("Image must be 5 MB or smaller");

        byte[] head;
        try (InputStream in = file.getInputStream()) {
            head = in.readNBytes(16);
        } catch (IOException e) {
            throw bad("Couldn't read the file");
        }

        String ext = detectExtension(head);       // based on the real bytes, not the file name
        if (ext == null) throw bad("Only JPG, PNG, WebP and GIF images are allowed");

        String name = UUID.randomUUID() + "." + ext;   // random name: never trust the original one
        Path target = dir.resolve(name).normalize();
        try (InputStream in = file.getInputStream()) {
            Files.copy(in, target);
        } catch (IOException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Couldn't save the file");
        }
        return new UploadResponse(publicUrl + "/" + name);
    }

    private static String detectExtension(byte[] b) {
        if (b.length >= 3 && (b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF) {
            return "jpg";
        }
        if (b.length >= 8 && (b[0] & 0xFF) == 0x89 && b[1] == 'P' && b[2] == 'N' && b[3] == 'G'
                && b[4] == 0x0D && b[5] == 0x0A && b[6] == 0x1A && b[7] == 0x0A) {
            return "png";
        }
        if (b.length >= 6 && b[0] == 'G' && b[1] == 'I' && b[2] == 'F' && b[3] == '8'
                && (b[4] == '7' || b[4] == '9') && b[5] == 'a') {
            return "gif";
        }
        if (b.length >= 12 && b[0] == 'R' && b[1] == 'I' && b[2] == 'F' && b[3] == 'F'
                && b[8] == 'W' && b[9] == 'E' && b[10] == 'B' && b[11] == 'P') {
            return "webp";
        }
        return null;
    }

    private static ResponseStatusException bad(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }
}