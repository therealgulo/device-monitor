CREATE TABLE status_reports (
                                id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                                device_id   UUID            NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
                                reported_at TIMESTAMPTZ     NOT NULL DEFAULT now(),
                                status      VARCHAR(20)     NOT NULL,
                                message     TEXT,

                                CONSTRAINT chk_status CHECK (
                                    status IN ('ONLINE','OFFLINE','DEGRADED')
                                    )
);

CREATE INDEX idx_status_reports_device_id_reported_at
    ON status_reports(device_id, reported_at DESC);

CREATE INDEX idx_status_reports_reported_at
    ON status_reports(reported_at DESC);