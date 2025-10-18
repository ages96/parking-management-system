package com.parking.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "transactions")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Transaction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "ticket_id")
    private Long ticketId;

    @Column(name = "ticket_number")
    private String ticketNumber;

    @Column(name = "plate")
    private String plate;

    @Column(name = "checkin_time")
    private LocalDateTime checkinTime;

    @Column(name = "checkout_time")
    private LocalDateTime checkoutTime;

    @Column(name = "price")
    private Long price;

    @Column(name = "amount_paid")
    private Long amountPaid;

    @Column(name = "change_amount")
    private Long changeAmount;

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

    @Column(name = "created_at")
    private LocalDateTime createdAt;
}
