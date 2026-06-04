package com.mareguro.devicemonitoring.controller;

import com.mareguro.devicemonitoring.dto.reponse.DeviceDetailResponse;
import com.mareguro.devicemonitoring.dto.reponse.DeviceSummaryResponse;
import com.mareguro.devicemonitoring.dto.request.RegisterDeviceRequest;
import com.mareguro.devicemonitoring.dto.request.SubmitStatusReportRequest;
import com.mareguro.devicemonitoring.service.DeviceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/devices")
@RequiredArgsConstructor
public class DeviceController {

    private final DeviceService deviceService;

    @PostMapping
    public ResponseEntity<DeviceSummaryResponse> registerDevice(
            @Valid @RequestBody RegisterDeviceRequest request) {

        DeviceSummaryResponse response = deviceService.registerDevice(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/{id}/reports")
    public ResponseEntity<Map<String, String>> submitReport(
            @PathVariable UUID id,
            @Valid @RequestBody SubmitStatusReportRequest request) {

        deviceService.submitStatusReport(id, request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("message", "Report submitted successfully"));
    }

    @GetMapping
    public ResponseEntity<List<DeviceSummaryResponse>> listDevices() {
        return ResponseEntity.ok(deviceService.listAllDevices());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DeviceDetailResponse> getDevice(@PathVariable UUID id) {
        return ResponseEntity.ok(deviceService.getDeviceDetail(id));
    }
}
