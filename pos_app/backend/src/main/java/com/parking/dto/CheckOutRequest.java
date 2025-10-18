package com.parking.dto;

import lombok.Data;

import javax.validation.constraints.NotBlank;

@Data
public class CheckOutRequest {
    @NotBlank
    private String plate;

    private String cashierName;
    private String paymentMethod;
    private Long amountPaid;
}
