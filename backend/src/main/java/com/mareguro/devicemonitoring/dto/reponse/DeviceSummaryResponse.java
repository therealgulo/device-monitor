package com.mareguro.devicemonitoring.dto.reponse;

import com.mareguro.devicemonitoring.domain.enums.DeviceStatus;
import com.mareguro.devicemonitoring.domain.enums.DeviceType;
import lombok.Builder;
import lombok.Data;

import java.time.Instant;
import java.util.UUID;

@Data
@Builder
public class DeviceSummaryResponse {
    private UUID id;
    private String name;
    private DeviceType deviceType;
    private String hostname;
    private String location;
    private Instant registeredAt;
    private DeviceStatus currentStatus;   // null if never reported
    private Instant lastReportAt;         // null if never reported
    private boolean stale;
}