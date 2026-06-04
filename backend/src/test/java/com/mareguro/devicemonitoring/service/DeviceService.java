package com.mareguro.devicemonitoring.service;


import com.mareguro.devicemonitoring.dto.request.RegisterDeviceRequest;
import com.mareguro.devicemonitoring.dto.request.SubmitStatusReportRequest;

import com.mareguro.devicemonitoring.exception.DeviceNotFoundException;
import com.mareguro.devicemonitoring.domain.entity.Device;
import com.mareguro.devicemonitoring.domain.enums.DeviceStatus;
import com.mareguro.devicemonitoring.domain.enums.DeviceType;
import com.mareguro.devicemonitoring.domain.entity.StatusReport;
import com.mareguro.devicemonitoring.repository.DeviceRepository;
import com.mareguro.devicemonitoring.repository.StatusReportRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Pageable;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class DeviceServiceTest {

    @Mock
    private DeviceRepository deviceRepository;

    @Mock
    private StatusReportRepository statusReportRepository;

    @InjectMocks
    private DeviceService deviceService;

    private Device sampleDevice;
    private UUID deviceId;

    @BeforeEach
    void setUp() {
        deviceId = UUID.randomUUID();
        sampleDevice = Device.builder()
                .id(deviceId)
                .name("Test Router")
                .deviceType(DeviceType.ROUTER)
                .hostname("10.0.0.1")
                .location("Test DC")
                .registeredAt(Instant.now())
                .build();
    }

    @Test
    @DisplayName("registerDevice: should save and return a summary with stale=true (no reports yet)")
    void registerDevice_shouldReturnSummaryWithStaleTrue() {
        var request = new RegisterDeviceRequest();
        request.setName("Test Router");
        request.setDeviceType(DeviceType.ROUTER);
        request.setHostname("10.0.0.1");
        request.setLocation("Test DC");

        when(deviceRepository.save(any(Device.class))).thenReturn(sampleDevice);

        var result = deviceService.registerDevice(request);

        assertThat(result.getName()).isEqualTo("Test Router");
        assertThat(result.getCurrentStatus()).isNull();
        assertThat(result.isStale()).isTrue();
        verify(deviceRepository).save(any(Device.class));
    }

    @Test
    @DisplayName("submitStatusReport: should persist a report for existing device")
    void submitStatusReport_shouldSaveReport() {
        var request = new SubmitStatusReportRequest();
        request.setStatus(DeviceStatus.ONLINE);
        request.setMessage("All good");

        when(deviceRepository.findById(deviceId)).thenReturn(Optional.of(sampleDevice));
        when(statusReportRepository.save(any(StatusReport.class))).thenReturn(new StatusReport());

        assertThatNoException().isThrownBy(() ->
                deviceService.submitStatusReport(deviceId, request));

        verify(statusReportRepository).save(any(StatusReport.class));
    }

    @Test
    @DisplayName("submitStatusReport: should throw DeviceNotFoundException for unknown device")
    void submitStatusReport_unknownDevice_shouldThrow() {
        var request = new SubmitStatusReportRequest();
        request.setStatus(DeviceStatus.OFFLINE);

        when(deviceRepository.findById(deviceId)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> deviceService.submitStatusReport(deviceId, request))
                .isInstanceOf(DeviceNotFoundException.class);
    }

    @Test
    @DisplayName("getDeviceDetail: device with recent report should not be stale")
    void getDeviceDetail_recentReport_notStale() {
        StatusReport freshReport = StatusReport.builder()
                .id(UUID.randomUUID())
                .device(sampleDevice)
                .status(DeviceStatus.ONLINE)
                .reportedAt(Instant.now().minusSeconds(60)) // 1 min ago
                .build();

        when(deviceRepository.findById(deviceId)).thenReturn(Optional.of(sampleDevice));
        when(statusReportRepository.findByDeviceOrderByReportedAtDesc(
                eq(sampleDevice), any(Pageable.class)))
                .thenReturn(List.of(freshReport));

        var detail = deviceService.getDeviceDetail(deviceId);

        assertThat(detail.isStale()).isFalse();
        assertThat(detail.getCurrentStatus()).isEqualTo(DeviceStatus.ONLINE);
        assertThat(detail.getRecentReports()).hasSize(1);
    }

    @Test
    @DisplayName("getDeviceDetail: device with old report should be stale")
    void getDeviceDetail_oldReport_isStale() {
        StatusReport staleReport = StatusReport.builder()
                .id(UUID.randomUUID())
                .device(sampleDevice)
                .status(DeviceStatus.ONLINE)
                .reportedAt(Instant.now().minusSeconds(60 * 20)) // 20 min ago
                .build();

        when(deviceRepository.findById(deviceId)).thenReturn(Optional.of(sampleDevice));
        when(statusReportRepository.findByDeviceOrderByReportedAtDesc(
                eq(sampleDevice), any(Pageable.class)))
                .thenReturn(List.of(staleReport));

        var detail = deviceService.getDeviceDetail(deviceId);

        assertThat(detail.isStale()).isTrue();
    }

    @Test
    @DisplayName("getDeviceDetail: device with no reports is stale with null status")
    void getDeviceDetail_noReports_isStaleWithNullStatus() {
        when(deviceRepository.findById(deviceId)).thenReturn(Optional.of(sampleDevice));
        when(statusReportRepository.findByDeviceOrderByReportedAtDesc(
                eq(sampleDevice), any(Pageable.class)))
                .thenReturn(List.of());

        var detail = deviceService.getDeviceDetail(deviceId);

        assertThat(detail.isStale()).isTrue();
        assertThat(detail.getCurrentStatus()).isNull();
        assertThat(detail.getRecentReports()).isEmpty();
    }
}