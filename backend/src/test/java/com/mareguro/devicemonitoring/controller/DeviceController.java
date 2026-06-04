package com.mareguro.devicemonitoring.controller;

import com.mareguro.devicemonitoring.dto.reponse.DeviceSummaryResponse;
import com.mareguro.devicemonitoring.dto.request.RegisterDeviceRequest;
import com.mareguro.devicemonitoring.dto.request.SubmitStatusReportRequest;
import com.mareguro.devicemonitoring.domain.enums.DeviceStatus;
import com.mareguro.devicemonitoring.domain.enums.DeviceType;
import com.mareguro.devicemonitoring.service.DeviceService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(DeviceController.class)
class DeviceControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Mock
    private DeviceService deviceService;

    @Test
    @DisplayName("POST /api/v1/devices - should return 201 with created device")
    void registerDevice_validRequest_returns201() throws Exception {
        var request = new RegisterDeviceRequest();
        request.setName("Core Router");
        request.setDeviceType(DeviceType.ROUTER);
        request.setHostname("10.0.0.1");
        request.setLocation("DC Rack A1");

        var response = DeviceSummaryResponse.builder()
                .id(UUID.randomUUID())
                .name("Core Router")
                .deviceType(DeviceType.ROUTER)
                .hostname("10.0.0.1")
                .location("DC Rack A1")
                .registeredAt(Instant.now())
                .stale(true)
                .build();

        when(deviceService.registerDevice(any())).thenReturn(response);

        mockMvc.perform(post("/api/v1/devices")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Core Router"))
                .andExpect(jsonPath("$.deviceType").value("ROUTER"))
                .andExpect(jsonPath("$.stale").value(true));
    }

    @Test
    @DisplayName("POST /api/v1/devices - missing required fields returns 400")
    void registerDevice_missingFields_returns400() throws Exception {
        var request = new RegisterDeviceRequest();
        // intentionally empty

        mockMvc.perform(post("/api/v1/devices")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors").exists());
    }

    @Test
    @DisplayName("GET /api/v1/devices - returns list of device summaries")
    void listDevices_returns200WithList() throws Exception {
        var summary = DeviceSummaryResponse.builder()
                .id(UUID.randomUUID())
                .name("Switch 01")
                .deviceType(DeviceType.SWITCH)
                .hostname("10.0.0.5")
                .location("Rack B")
                .registeredAt(Instant.now())
                .currentStatus(DeviceStatus.ONLINE)
                .lastReportAt(Instant.now())
                .stale(false)
                .build();

        when(deviceService.listAllDevices()).thenReturn(List.of(summary));

        mockMvc.perform(get("/api/v1/devices"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Switch 01"))
                .andExpect(jsonPath("$[0].currentStatus").value("ONLINE"))
                .andExpect(jsonPath("$[0].stale").value(false));
    }

    @Test
    @DisplayName("POST /api/v1/devices/{id}/reports - valid report returns 201")
    void submitReport_validRequest_returns201() throws Exception {
        var request = new SubmitStatusReportRequest();
        request.setStatus(DeviceStatus.DEGRADED);
        request.setMessage("High CPU");

        doNothing().when(deviceService).submitStatusReport(any(), any());

        mockMvc.perform(post("/api/v1/devices/{id}/reports", UUID.randomUUID())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated());
    }
}