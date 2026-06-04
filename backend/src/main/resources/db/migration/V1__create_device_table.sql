CREATE TABLE devices (
                         id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                         name        VARCHAR(255)    NOT NULL,
                         device_type VARCHAR(50)     NOT NULL,
                         hostname    VARCHAR(255)    NOT NULL,
                         location    VARCHAR(255)    NOT NULL,
                         registered_at TIMESTAMPTZ   NOT NULL DEFAULT now(),

                         CONSTRAINT chk_device_type CHECK (
                             device_type IN ('CPE','ROUTER','SWITCH','ACCESS_POINT','FIREWALL','ONT','OTHER')
                             )
);

CREATE INDEX idx_devices_device_type ON devices(device_type);
CREATE INDEX idx_devices_registered_at ON devices(registered_at);
