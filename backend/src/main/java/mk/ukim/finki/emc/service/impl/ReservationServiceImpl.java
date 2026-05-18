package mk.ukim.finki.emc.service.impl;

import lombok.RequiredArgsConstructor;
import mk.ukim.finki.emc.exception.AccommodationAlreadyReservedException;
import mk.ukim.finki.emc.exception.HostCannotReserveOwnAccommodationException;
import mk.ukim.finki.emc.exception.UserAlreadyHasReservationException;
import mk.ukim.finki.emc.dto.ReservationDto;
import mk.ukim.finki.emc.model.Accommodation;
import mk.ukim.finki.emc.model.Reservation;
import mk.ukim.finki.emc.model.User;
import mk.ukim.finki.emc.repository.ReservationRepository;
import mk.ukim.finki.emc.repository.UserRepository;
import mk.ukim.finki.emc.service.AccommodationService;
import mk.ukim.finki.emc.service.ReservationService;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReservationServiceImpl implements ReservationService {

    private final ReservationRepository reservationRepository;
    private final UserRepository userRepository;
    private final AccommodationService accommodationService;

    @Override
    @Transactional(readOnly = true)
    public List<ReservationDto> findAll() {
        return reservationRepository.findAllByOrderByReservedAtDesc()
                .stream()
                .map(ReservationDto::from)
                .toList();
    }

    @Override
    @Transactional
    public Reservation reserve(Long accommodationId) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalStateException("Authenticated user not found: " + username));

        if (reservationRepository.existsByUser_Id(user.getId())) {
            throw new UserAlreadyHasReservationException(username);
        }

        Accommodation accommodation = accommodationService.findWithDetailsById(accommodationId);

        if (accommodation.getHost().getId().equals(user.getId())) {
            throw new HostCannotReserveOwnAccommodationException();
        }

        if (reservationRepository.existsByAccommodation_Id(accommodationId)) {
            throw new AccommodationAlreadyReservedException(accommodationId);
        }

        LocalDateTime reservedAt = LocalDateTime.now();
        Reservation reservation = new Reservation();
        reservation.setAccommodation(accommodation);
        reservation.setUser(user);
        reservation.setReservedAt(reservedAt);
        reservation.setReleaseAt(reservedAt.plusDays(1));
        return reservationRepository.save(reservation);
    }
}
