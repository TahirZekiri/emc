package mk.ukim.finki.emc.service;

import mk.ukim.finki.emc.dto.AccommodationDto;
import mk.ukim.finki.emc.model.Accommodation;

import java.util.List;

public interface AccommodationService {
    List<Accommodation> findAll();
    Accommodation findById(Long id);
    Accommodation create(AccommodationDto dto);
    Accommodation update(Long id, AccommodationDto dto);
    void delete(Long id);
    Accommodation markAsRented(Long id);
}
