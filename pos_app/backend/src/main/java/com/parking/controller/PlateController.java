package com.parking.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.Map;

@RestController
@RequestMapping("/api/plates")
public class PlateController {

    @PostMapping("/recognize")
    public ResponseEntity<?> recognize(@RequestBody Map<String, String> body) {
        String dataUrl = body.get("image");
        // TODO: decode base64 and call an actual plate recognition service
        // For now return a placeholder fake plate for testing the UI flow
        String fakePlate = "B1234ABC";
        return ResponseEntity.ok(Map.of("plate", fakePlate));
    }
}
