CREATE TABLE activity_log (
    id                 BIGSERIAL    PRIMARY KEY,
    accommodation_id   BIGINT       NOT NULL,
    accommodation_name VARCHAR(200) NOT NULL,
    event_time         TIMESTAMP    NOT NULL,
    event_type         VARCHAR(50)  NOT NULL
);
