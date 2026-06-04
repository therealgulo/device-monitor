package com.mareguro.devicemonitoring.repository;

import com.mareguro.devicemonitoring.domain.entity.Device;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface DeviceRepository extends JpaRepository<Device, UUID> {

    @Query(value = """
        SELECT
            d.id,
            d.name,
            d.device_type,
            d.hostname,
            d.location,
            d.registered_at,
            latest.status          AS current_status,
            latest.reported_at     AS last_report_at,
            CASE
                WHEN latest.reported_at IS NULL
                     OR latest.reported_at < (now() - INTERVAL '15 minutes')
                THEN true
                ELSE false
            END                    AS stale
        FROM devices d
        LEFT JOIN LATERAL (
            SELECT sr.status, sr.reported_at
            FROM   status_reports sr
            WHERE  sr.device_id = d.id
            ORDER  BY sr.reported_at DESC
            LIMIT  1
        ) latest ON true
        ORDER BY d.registered_at DESC
        """, nativeQuery = true)
    List<Object[]> findAllWithLatestStatus();
}