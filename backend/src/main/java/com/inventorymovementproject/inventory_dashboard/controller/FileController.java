package com.inventorymovementproject.inventory_dashboard.controller;

import com.inventorymovementproject.inventory_dashboard.service.MovementService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class FileController {

    private final MovementService movementService;

    public FileController(MovementService movementService) {
        this.movementService = movementService;
    }

    /**
     * POST /api/verify-file
     * Accepts multipart: file (JSON) + shaDigest (string)
     * Verifies SHA-256, persists if valid, returns parsed records.
     */
    @PostMapping("/verify-file")
    public ResponseEntity<?> verifyFile(
            @RequestParam("file") MultipartFile file,
            @RequestParam("shaDigest") String shaDigest) {
        try {
            byte[] bytes = file.getBytes();
            boolean valid = movementService.verifyAndPersist(bytes, shaDigest);

            if (!valid) {
                return ResponseEntity.badRequest()
                    .body(Map.of(
                        "status", "INVALID",
                        "message", "SHA-256 digest mismatch. File may be corrupted."
                    ));
            }
            return ResponseEntity.ok(Map.of(
                "status", "VALID",
                "message", "File verified and persisted successfully."
            ));
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                .body(Map.of("status", "ERROR", "message", e.getMessage()));
        }
    }
}
