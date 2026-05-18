package mk.ukim.finki.emc.dto;

import mk.ukim.finki.emc.model.Reservation;

import java.time.LocalDateTime;

public record ReservationDto(
        Long id,
        Long accommodationId,
        String accommodationName,
        Long userId,
        String username,
        LocalDateTime reservedAt,
        LocalDateTime releaseAt
) {
    public static ReservationDto from(Reservation reservation) {
        return new ReservationDto(
                reservation.getId(),
                reservation.getAccommodation().getId(),
                reservation.getAccommodation().getName(),
                reservation.getUser().getId(),
                reservation.getUser().getUsername(),
                reservation.getReservedAt(),
                reservation.getReleaseAt()
        );
    }
}
