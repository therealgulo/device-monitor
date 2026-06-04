package com.mareguro.devicemonitoring.dto.reponse;

import com.mareguro.devicemonitoring.domain.enums.DeviceStatus;
import com.mareguro.devicemonitoring.domain.enums.DeviceType;
import lombok.Builder;
import lombok.Data;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Data
@Builder
public class DeviceDetailResponse {
    private UUID id;
    private String name;
    private DeviceType deviceType;
    private String hostname;
    private String location;
    private Instant registeredAt;
    private DeviceStatus currentStatus;
    private Instant lastReportAt;
    private boolean stale;
    private List<StatusReportResponse> recentReports;

    @Data
    @Builder
    public static class StatusReportResponse {
        private UUID id;
        private Instant reportedAt;
        private DeviceStatus status;
        private String message;
    }
}