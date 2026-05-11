CREATE TABLE countries (
    id        BIGSERIAL PRIMARY KEY,
    name      VARCHAR(100) NOT NULL,
    continent VARCHAR(100) NOT NULL
);

CREATE TABLE hosts (
    id         BIGSERIAL PRIMARY KEY,
    created_at TIMESTAMP    NOT NULL,
    updated_at TIMESTAMP    NOT NULL,
    name       VARCHAR(100) NOT NULL,
    surname    VARCHAR(100) NOT NULL,
    country_id BIGINT       NOT NULL REFERENCES countries (id)
);

CREATE TABLE accommodations (
    id         BIGSERIAL    PRIMARY KEY,
    created_at TIMESTAMP    NOT NULL,
    updated_at TIMESTAMP    NOT NULL,
    name       VARCHAR(200) NOT NULL,
    category   VARCHAR(20)  NOT NULL,
    condition  VARCHAR(10)  NOT NULL DEFAULT 'GOOD',
    is_rented  BOOLEAN      NOT NULL DEFAULT FALSE,
    host_id    BIGINT       NOT NULL REFERENCES hosts (id),
    num_rooms  INTEGER      NOT NULL
);
