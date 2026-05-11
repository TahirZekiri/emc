package mk.ukim.finki.emc.service;

import mk.ukim.finki.emc.dto.CountryDto;
import mk.ukim.finki.emc.model.Country;

import java.util.List;

public interface CountryService {
    List<Country> findAll();
    Country findById(Long id);
    Country create(CountryDto dto);
    Country update(Long id, CountryDto dto);
    void delete(Long id);
}
