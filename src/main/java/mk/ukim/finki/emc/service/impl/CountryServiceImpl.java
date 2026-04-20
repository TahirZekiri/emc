package mk.ukim.finki.emc.service.impl;

import lombok.RequiredArgsConstructor;
import mk.ukim.finki.emc.dto.CountryDto;
import mk.ukim.finki.emc.exception.CountryNotFoundException;
import mk.ukim.finki.emc.model.Country;
import mk.ukim.finki.emc.repository.CountryRepository;
import mk.ukim.finki.emc.service.CountryService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CountryServiceImpl implements CountryService {

    private final CountryRepository countryRepository;

    @Override
    public List<Country> findAll() {
        return countryRepository.findAll();
    }

    @Override
    public Country findById(Long id) {
        return countryRepository.findById(id)
                .orElseThrow(() -> new CountryNotFoundException(id));
    }

    @Override
    public Country create(CountryDto dto) {
        Country country = new Country();
        country.setName(dto.getName());
        country.setContinent(dto.getContinent());
        return countryRepository.save(country);
    }

    @Override
    public Country update(Long id, CountryDto dto) {
        Country country = findById(id);
        country.setName(dto.getName());
        country.setContinent(dto.getContinent());
        return countryRepository.save(country);
    }

    @Override
    public void delete(Long id) {
        findById(id);
        countryRepository.deleteById(id);
    }
}
