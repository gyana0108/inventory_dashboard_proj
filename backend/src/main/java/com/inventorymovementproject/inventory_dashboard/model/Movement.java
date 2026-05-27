package com.inventorymovementproject.inventory_dashboard.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class Movement {
    private String id;
    private String timestamp;  // "2026-03-10T17:46:00Z"
    private String sku;
    private String movementType;  // "IN" or "OUT"
    private int quantity;
    private String warehouse;  // bonus field
}
