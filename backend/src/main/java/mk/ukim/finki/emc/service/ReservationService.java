package mk.ukim.finki.emc.service;

import mk.ukim.finki.emc.model.Reservation;
import mk.ukim.finki.emc.dto.ReservationDto;

import java.util.List;

public interface ReservationService {
    List<ReservationDto> findAll();

    Reservation reserve(Long accommodationId);
}
