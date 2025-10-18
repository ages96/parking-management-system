package com.parking.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class TicketDTO {
    private Long id;
    private String plate;
    private LocalDateTime checkinTime;
    private LocalDateTime checkoutTime;
    private Long price;
    private boolean finished;
    private String ownerName;
    private String phone;
    private String vehicleType;
    private String slot;
    private String remarks;
    private String cashierName;
    private String paymentMethod;
    private String ticketNumber;
    private Long amountPaid;
    private Long changeAmount;
}
