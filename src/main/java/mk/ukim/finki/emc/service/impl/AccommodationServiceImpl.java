package mk.ukim.finki.emc.service.impl;

import lombok.RequiredArgsConstructor;
import mk.ukim.finki.emc.dto.AccommodationDto;
import mk.ukim.finki.emc.exception.AccommodationAlreadyRentedException;
import mk.ukim.finki.emc.exception.AccommodationNotInBadConditionException;
import mk.ukim.finki.emc.exception.AccommodationNotFoundException;
import mk.ukim.finki.emc.model.Accommodation;
import mk.ukim.finki.emc.model.Host;
import mk.ukim.finki.emc.model.enums.AccommodationCondition;
import mk.ukim.finki.emc.repository.AccommodationRepository;
import mk.ukim.finki.emc.service.AccommodationService;
import mk.ukim.finki.emc.service.HostService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AccommodationServiceImpl implements AccommodationService {

    private final AccommodationRepository accommodationRepository;
    private final HostService hostService;

    @Override
    public List<Accommodation> findAll() {
        return accommodationRepository.findAll();
    }

    @Override
    public Accommodation findById(Long id) {
        return accommodationRepository.findById(id)
                .orElseThrow(() -> new AccommodationNotFoundException(id));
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
        if (Boolean.TRUE.equals(accommodation.getIsRented())) {
            throw new AccommodationAlreadyRentedException(id);
        }
        accommodation.setIsRented(true);
        return accommodationRepository.save(accommodation);
    }
}
