package com.mareguro.devicemonitoring.dto.request;


import com.mareguro.devicemonitoring.domain.enums.DeviceStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class SubmitStatusReportRequest {

    @NotNull(message = "Status is required")
    private DeviceStatus status;

    private String message; // optional diagnostic info
}