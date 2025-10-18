package com.parking.controller;

import com.parking.dto.CheckInRequest;
import com.parking.dto.CheckOutRequest;
import com.parking.model.Ticket;
import com.parking.service.TicketService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.Optional;

@RestController
@RequestMapping("/api/tickets")
@CrossOrigin(origins = "http://localhost:3000")
public class TicketController {
    private final TicketService ticketService;

    @Autowired
    public TicketController(TicketService ticketService) {
        this.ticketService = ticketService;
    }

    @PostMapping("/checkin")
    public ResponseEntity<?> checkIn(@Valid @RequestBody CheckInRequest req) {
        try {
            Ticket t = ticketService.checkIn(req);
            return ResponseEntity.ok(t);
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/preview")
    public ResponseEntity<?> preview(@Valid @RequestBody CheckOutRequest req) {
        Optional<Ticket> t = ticketService.previewCheckOut(req.getPlate().trim().toUpperCase());
        if (t.isEmpty()) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(t.get());
    }

    @PostMapping("/checkout")
    public ResponseEntity<?> checkout(@Valid @RequestBody CheckOutRequest req) {
        try {
            Ticket t = ticketService.completeCheckOut(req);
            return ResponseEntity.ok(t);
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
