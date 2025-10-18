package com.parking.service;

import com.parking.dto.CheckInRequest;
import com.parking.dto.CheckOutRequest;
import com.parking.model.Ticket;

import java.util.Optional;

public interface TicketService {
    Ticket checkIn(CheckInRequest req) throws IllegalStateException;
    Optional<Ticket> previewCheckOut(String plate);
    Ticket completeCheckOut(CheckOutRequest req) throws IllegalStateException;
}
