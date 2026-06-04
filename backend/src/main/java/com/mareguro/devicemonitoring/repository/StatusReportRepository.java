package com.mareguro.devicemonitoring.repository;

import com.mareguro.devicemonitoring.domain.entity.Device;
import com.mareguro.devicemonitoring.domain.entity.StatusReport;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface StatusReportRepository extends JpaRepository<StatusReport, UUID> {

    List<StatusReport> findByDeviceOrderByReportedAtDesc(Device device, Pageable pageable);
}