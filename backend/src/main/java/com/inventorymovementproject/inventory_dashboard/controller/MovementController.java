package com.inventorymovementproject.inventory_dashboard.controller;

import com.inventorymovementproject.inventory_dashboard.model.Movement;
import com.inventorymovementproject.inventory_dashboard.service.MovementService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class MovementController {

    private final MovementService movementService;

    public MovementController(MovementService movementService) {
        this.movementService = movementService;
    }

    /**
     * GET /api/movements?from=YYYY-MM-DD&to=YYYY-MM-DD&type=IN|OUT&warehouse=WH-NORTH
     * Returns filtered movement records.
     */
    @GetMapping("/movements")
    public List<Movement> getMovements(
            @RequestParam String from,
            @RequestParam String to,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String warehouse) {
        return movementService.filter(from, to, type, warehouse);
    }
}
