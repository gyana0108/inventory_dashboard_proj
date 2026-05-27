package com.inventorymovementproject.inventory_dashboard.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.inventorymovementproject.inventory_dashboard.model.Movement;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.io.*;
import java.nio.file.*;
import java.security.MessageDigest;
import java.time.Instant;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class MovementService {

    @Value("${app.data.file}")
    private String dataFilePath;

    private final ObjectMapper mapper = new ObjectMapper();
    private List<Movement> movements = new ArrayList<>();

    // Load data file on startup
    @PostConstruct
    public void init() throws IOException {
        File file = resolveFile();
        if (file.exists()) {
            movements = mapper.readValue(file, new TypeReference<>() {});
        } else {
            // Fall back to bundled resource
            InputStream is = getClass().getClassLoader()
                .getResourceAsStream("data/movements.json");
            if (is != null) {
                movements = mapper.readValue(is, new TypeReference<>() {});
            }
        }
    }

    // SHA-256 Verification
    /**
     * Recompute SHA-256 of the raw bytes and compare to the client-provided digest.
     * Returns true if they match.
     */
    public boolean verifyAndPersist(byte[] fileBytes, String clientHash)
            throws Exception {
        String serverHash = sha256Hex(fileBytes);
        if (!serverHash.equalsIgnoreCase(clientHash)) {
            return false;
        }
        // Hash matches — parse and persist
        List<Movement> parsed = mapper.readValue(fileBytes, new TypeReference<>() {});
        this.movements = parsed;

        File target = resolveFile();
        target.getParentFile().mkdirs();
        mapper.writeValue(target, parsed);
        return true;
    }

    // Filtering
    /**
     * Filter movements by date range, type, and optional warehouse.
     * from/to are inclusive date strings "YYYY-MM-DD".
     */
    public List<Movement> filter(String from, String to,
                                  String type, String warehouse) {
        Instant fromI = Instant.parse(from + "T00:00:00Z");
        Instant toI   = Instant.parse(to   + "T23:59:59Z");

        return movements.stream()
            .filter(m -> {
                Instant ts = Instant.parse(m.getTimestamp());
                return !ts.isBefore(fromI) && !ts.isAfter(toI);
            })
            .filter(m -> type == null || type.isBlank()
                    || m.getMovementType().equalsIgnoreCase(type))
            .filter(m -> warehouse == null || warehouse.isBlank()
                    || m.getWarehouse().equalsIgnoreCase(warehouse))
            .collect(Collectors.toList());
    }

    // Helpers
    private String sha256Hex(byte[] data) throws Exception {
        MessageDigest digest = MessageDigest.getInstance("SHA-256");
        byte[] hash = digest.digest(data);
        StringBuilder sb = new StringBuilder();
        for (byte b : hash) sb.append(String.format("%02x", b));
        return sb.toString();
    }

    private File resolveFile() {
        return new File(dataFilePath);
    }
}
