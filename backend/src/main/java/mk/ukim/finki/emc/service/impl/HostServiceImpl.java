package mk.ukim.finki.emc.service.impl;

import lombok.RequiredArgsConstructor;
import mk.ukim.finki.emc.dto.HostDto;
import mk.ukim.finki.emc.exception.HostNotFoundException;
import mk.ukim.finki.emc.model.Country;
import mk.ukim.finki.emc.model.Host;
import mk.ukim.finki.emc.repository.HostRepository;
import mk.ukim.finki.emc.service.CountryService;
import mk.ukim.finki.emc.service.HostService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class HostServiceImpl implements HostService {

    private final HostRepository hostRepository;
    private final CountryService countryService;

    @Override
    public List<Host> findAll() {
        return hostRepository.findAll();
    }

    @Override
    public Host findById(Long id) {
        return hostRepository.findById(id)
                .orElseThrow(() -> new HostNotFoundException(id));
    }

    @Override
    public Host create(HostDto dto) {
        Country country = countryService.findById(dto.getCountryId());
        Host host = new Host();
        host.setName(dto.getName());
        host.setSurname(dto.getSurname());
        host.setCountry(country);
        return hostRepository.save(host);
    }

    @Override
    public Host update(Long id, HostDto dto) {
        Host host = findById(id);
        Country country = countryService.findById(dto.getCountryId());
        host.setName(dto.getName());
        host.setSurname(dto.getSurname());
        host.setCountry(country);
        return hostRepository.save(host);
    }

    @Override
    public void delete(Long id) {
        findById(id);
        hostRepository.deleteById(id);
    }
}
