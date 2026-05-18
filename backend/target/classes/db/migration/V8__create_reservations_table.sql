CREATE TABLE reservations (
    id               BIGSERIAL PRIMARY KEY,
    accommodation_id BIGINT    NOT NULL UNIQUE,
    user_id          BIGINT    NOT NULL UNIQUE,
    reserved_at      TIMESTAMP NOT NULL,
    release_at       TIMESTAMP NOT NULL,
    CONSTRAINT fk_reservations_accommodation
        FOREIGN KEY (accommodation_id) REFERENCES accommodations (id) ON DELETE CASCADE,
    CONSTRAINT fk_reservations_user
        FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);
