package com.parking.dto;

import lombok.Data;

import javax.validation.constraints.NotBlank;

@Data
public class CheckInRequest {
    @NotBlank
    private String plate;

    private String ownerName;
    private String phone;
    private String vehicleType;
    private String slot;
    private String remarks;
}
