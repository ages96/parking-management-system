package com.parking.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tickets")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Ticket {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "plate", nullable = false)
    private String plate;

    @Column(name = "checkin_time", nullable = false)
    private LocalDateTime checkinTime;

    @Column(name = "checkout_time")
    private LocalDateTime checkoutTime;

    @Column(name = "price")
    private Long price;

    @Column(name = "finished", nullable = false)
    private boolean finished = false;

    @Column(name = "owner_name")
    private String ownerName;

    @Column(name = "phone")
    private String phone;

    @Column(name = "vehicle_type")
    private String vehicleType;

    @Column(name = "slot")
    private String slot;

    @Column(name = "remarks")
    private String remarks;

    @Column(name = "cashier_name")
    private String cashierName;

    @Column(name = "payment_method")
    private String paymentMethod;

    @Column(name = "ticket_number", unique = true)
    private String ticketNumber;

    @Column(name = "amount_paid")
    private Long amountPaid;

    @Column(name = "change_amount")
    private Long changeAmount;
}
