package com.mareguro.devicemonitoring.dto.request;

import com.mareguro.devicemonitoring.domain.enums.DeviceType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class RegisterDeviceRequest {

    @NotBlank(message = "Device name is required")
    private String name;

    @NotNull(message = "Device type is required")
    private DeviceType deviceType;

    @NotBlank(message = "Hostname or IP address is required")
    private String hostname;

    @NotBlank(message = "Physical location is required")
    private String location;
}