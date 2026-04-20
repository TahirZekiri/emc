package mk.ukim.finki.emc.service.impl;

import lombok.RequiredArgsConstructor;
import mk.ukim.finki.emc.dto.AccommodationDto;
import mk.ukim.finki.emc.dto.AccommodationShortDto;
import mk.ukim.finki.emc.event.AccommodationFullyOccupiedEvent;
import mk.ukim.finki.emc.event.AccommodationRentedEvent;
import mk.ukim.finki.emc.exception.AccommodationAlreadyRentedException;
import mk.ukim.finki.emc.exception.AccommodationNotInBadConditionException;
import mk.ukim.finki.emc.exception.AccommodationNotFoundException;
import mk.ukim.finki.emc.model.Accommodation;
import mk.ukim.finki.emc.model.Host;
import mk.ukim.finki.emc.model.enums.AccommodationCategory;
import mk.ukim.finki.emc.model.enums.AccommodationCondition;
import mk.ukim.finki.emc.projection.AccommodationDetailedProjection;
import mk.ukim.finki.emc.projection.AccommodationShortProjection;
import mk.ukim.finki.emc.repository.AccommodationRepository;
import mk.ukim.finki.emc.service.AccommodationService;
import mk.ukim.finki.emc.service.HostService;
import mk.ukim.finki.emc.specification.AccommodationSpecification;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AccommodationServiceImpl implements AccommodationService {

    private final AccommodationRepository accommodationRepository;
    private final HostService hostService;
    private final ApplicationEventPublisher eventPublisher;

    @Override
    public Page<AccommodationShortDto> findAll(AccommodationCategory category, Long hostId, Long countryId,
                                               Integer minRooms, Integer maxRooms, Boolean hasAvailableRooms,
                                               Pageable pageable) {
        Specification<Accommodation> spec = Specification
                .where(AccommodationSpecification.hasCategory(category))
                .and(AccommodationSpecification.hasHost(hostId))
                .and(AccommodationSpecification.hasCountry(countryId))
                .and(AccommodationSpecification.hasMinRooms(minRooms))
                .and(AccommodationSpecification.hasMaxRooms(maxRooms))
                .and(AccommodationSpecification.hasAvailableRooms(hasAvailableRooms));

        return accommodationRepository.findAll(spec, pageable).map(AccommodationShortDto::from);
    }

    @Override
    public Accommodation findById(Long id) {
        return accommodationRepository.findById(id)
                .orElseThrow(() -> new AccommodationNotFoundException(id));
    }

    @Override
    public Accommodation findWithDetailsById(Long id) {
        return accommodationRepository.findWithDetailsById(id)
                .orElseThrow(() -> new AccommodationNotFoundException(id));
    }

    @Override
    public List<AccommodationShortProjection> findAllShortProjections() {
        return accommodationRepository.findAllBy();
    }

    @Override
    public List<AccommodationDetailedProjection> findAllDetailedProjections() {
        return accommodationRepository.findAllDetailedBy();
    }

    @Override
    public Accommodation create(AccommodationDto dto) {
        Host host = hostService.findById(dto.getHostId());
        Accommodation accommodation = new Accommodation();
        accommodation.setName(dto.getName());
        accommodation.setCategory(dto.getCategory());
        accommodation.setCondition(dto.getCondition() != null ? dto.getCondition() : AccommodationCondition.GOOD);
        accommodation.setIsRented(false);
        accommodation.setHost(host);
        accommodation.setNumRooms(dto.getNumRooms());
        accommodation.setAvailableRooms(dto.getNumRooms());
        return accommodationRepository.save(accommodation);
    }

    @Override
    public Accommodation update(Long id, AccommodationDto dto) {
        Accommodation accommodation = findById(id);
        Host host = hostService.findById(dto.getHostId());
        accommodation.setName(dto.getName());
        accommodation.setCategory(dto.getCategory());
        if (dto.getCondition() != null) {
            accommodation.setCondition(dto.getCondition());
        }
        accommodation.setHost(host);
        accommodation.setNumRooms(dto.getNumRooms());
        return accommodationRepository.save(accommodation);
    }

    @Override
    public void delete(Long id) {
        Accommodation accommodation = findById(id);
        if (accommodation.getCondition() != AccommodationCondition.BAD) {
            throw new AccommodationNotInBadConditionException(id);
        }
        accommodationRepository.deleteById(id);
    }

    @Override
    public Accommodation markAsRented(Long id) {
        Accommodation accommodation = findById(id);
        if (accommodation.getAvailableRooms() <= 0) {
            throw new AccommodationAlreadyRentedException(id);
        }

        accommodation.setAvailableRooms(accommodation.getAvailableRooms() - 1);
        accommodation.setIsRented(true);
        Accommodation saved = accommodationRepository.save(accommodation);

        eventPublisher.publishEvent(new AccommodationRentedEvent(this, saved));

        if (saved.getAvailableRooms() == 0) {
            eventPublisher.publishEvent(new AccommodationFullyOccupiedEvent(this, saved));
        }

        return saved;
    }
}
