package mk.ukim.finki.emc.service;

import mk.ukim.finki.emc.dto.HostDto;
import mk.ukim.finki.emc.model.Host;

import java.util.List;

public interface HostService {
    List<Host> findAll();
    Host findById(Long id);
    Host create(HostDto dto);
    Host update(Long id, HostDto dto);
    void delete(Long id);
}
