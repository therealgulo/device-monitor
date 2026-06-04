package com.mareguro.devicemonitoring.service;

import com.mareguro.devicemonitoring.domain.entity.Device;
import com.mareguro.devicemonitoring.domain.entity.StatusReport;
import com.mareguro.devicemonitoring.domain.enums.DeviceStatus;
import com.mareguro.devicemonitoring.domain.enums.DeviceType;
import com.mareguro.devicemonitoring.dto.reponse.DeviceDetailResponse;
import com.mareguro.devicemonitoring.dto.reponse.DeviceSummaryResponse;
import com.mareguro.devicemonitoring.dto.request.RegisterDeviceRequest;
import com.mareguro.devicemonitoring.dto.request.SubmitStatusReportRequest;
import com.mareguro.devicemonitoring.exception.DeviceNotFoundException;
import com.mareguro.devicemonitoring.repository.DeviceRepository;
import com.mareguro.devicemonitoring.repository.StatusReportRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class DeviceService {

    private static final int RECENT_REPORTS_LIMIT = 20;
    private static final int STALE_THRESHOLD_MINUTES = 15;

    private final DeviceRepository deviceRepository;
    private final StatusReportRepository statusReportRepository;

    /**
     * Registers a new device in the monitoring system.
     */
    @Transactional
    public DeviceSummaryResponse registerDevice(RegisterDeviceRequest request) {
        Device device = Device.builder()
                .name(request.getName())
                .deviceType(request.getDeviceType())
                .hostname(request.getHostname())
                .location(request.getLocation())
                .build();

        device = deviceRepository.save(device);
        log.info("Registered new device: {} [{}]", device.getName(), device.getId());

        return DeviceSummaryResponse.builder()
                .id(device.getId())
                .name(device.getName())
                .deviceType(device.getDeviceType())
                .hostname(device.getHostname())
                .location(device.getLocation())
                .registeredAt(device.getRegisteredAt())
                .currentStatus(null)
                .lastReportAt(null)
                .stale(true) // newly registered with no reports is stale by definition
                .build();
    }

    /**
     * Records a status report for a device.
     */
    @Transactional
    public void submitStatusReport(UUID deviceId, SubmitStatusReportRequest request) {
        Device device = deviceRepository.findById(deviceId)
                .orElseThrow(() -> new DeviceNotFoundException(deviceId));

        StatusReport report = StatusReport.builder()
                .device(device)
                .status(request.getStatus())
                .message(request.getMessage())
                .build();

        statusReportRepository.save(report);
        log.info("Status report [{}] recorded for device {}", request.getStatus(), deviceId);
    }

    /**
     * Lists all devices with current status and stale indicator.
     * Uses a single optimised native query to avoid N+1 queries.
     */
    @Transactional(readOnly = true)
    public List<DeviceSummaryResponse> listAllDevices() {
        List<Object[]> rows = deviceRepository.findAllWithLatestStatus();

        return rows.stream().map(row -> {
            String rawStatus = (String) row[6];
            Object rawLastReport = row[7];
            boolean stale = (Boolean) row[8];

            return DeviceSummaryResponse.builder()
                    .id(UUID.fromString(row[0].toString()))
                    .name((String) row[1])
                    .deviceType(DeviceType.valueOf((String) row[2]))
                    .hostname((String) row[3])
                    .location((String) row[4])
                    .registeredAt(toInstant(row[5]))
                    .currentStatus(rawStatus != null ? DeviceStatus.valueOf(rawStatus) : null)
                    .lastReportAt(rawLastReport != null ? toInstant(rawLastReport) : null)
                    .stale(stale)
                    .build();
        }).toList();
    }

    /**
     * Returns a single device with its 20 most recent status reports.
     */
    @Transactional(readOnly = true)
    public DeviceDetailResponse getDeviceDetail(UUID deviceId) {
        Device device = deviceRepository.findById(deviceId)
                .orElseThrow(() -> new DeviceNotFoundException(deviceId));

        List<StatusReport> reports = statusReportRepository
                .findByDeviceOrderByReportedAtDesc(device, PageRequest.of(0, RECENT_REPORTS_LIMIT));

        StatusReport latest = reports.isEmpty() ? null : reports.get(0);
        boolean stale = isStale(latest);

        List<DeviceDetailResponse.StatusReportResponse> reportDtos = reports.stream()
                .map(r -> DeviceDetailResponse.StatusReportResponse.builder()
                        .id(r.getId())
                        .reportedAt(r.getReportedAt())
                        .status(r.getStatus())
                        .message(r.getMessage())
                        .build())
                .toList();

        return DeviceDetailResponse.builder()
                .id(device.getId())
                .name(device.getName())
                .deviceType(device.getDeviceType())
                .hostname(device.getHostname())
                .location(device.getLocation())
                .registeredAt(device.getRegisteredAt())
                .currentStatus(latest != null ? latest.getStatus() : null)
                .lastReportAt(latest != null ? latest.getReportedAt() : null)
                .stale(stale)
                .recentReports(reportDtos)
                .build();
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

    private boolean isStale(StatusReport latest) {
        if (latest == null) return true;
        return latest.getReportedAt()
                .isBefore(Instant.now().minusSeconds(STALE_THRESHOLD_MINUTES * 60L));
    }

    /**
     * JDBC returns timestamps as java.sql.Timestamp or OffsetDateTime depending
     * on the driver; this handles both safely.
     */
    private Instant toInstant(Object value) {
        if (value == null) return null;
        if (value instanceof java.sql.Timestamp ts) return ts.toInstant();
        if (value instanceof java.time.OffsetDateTime odt) return odt.toInstant();
        if (value instanceof Instant i) return i;
        throw new IllegalArgumentException("Cannot convert " + value.getClass() + " to Instant");
    }
}