package mk.ukim.finki.emc.service;

import mk.ukim.finki.emc.dto.AccommodationDto;
import mk.ukim.finki.emc.dto.AccommodationShortDto;
import mk.ukim.finki.emc.model.Accommodation;
import mk.ukim.finki.emc.model.enums.AccommodationCategory;
import mk.ukim.finki.emc.projection.AccommodationDetailedProjection;
import mk.ukim.finki.emc.projection.AccommodationShortProjection;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface AccommodationService {
    Page<AccommodationShortDto> findAll(
            AccommodationCategory category,
            Long hostId,
            Long countryId,
            Integer minRooms,
            Integer maxRooms,
            Boolean hasAvailableRooms,
            Pageable pageable);

    Accommodation findById(Long id);
    Accommodation findWithDetailsById(Long id);

    List<AccommodationShortProjection> findAllShortProjections();
    List<AccommodationDetailedProjection> findAllDetailedProjections();

    Accommodation create(AccommodationDto dto);
    Accommodation update(Long id, AccommodationDto dto);
    void delete(Long id);
    Accommodation markAsRented(Long id);
}
