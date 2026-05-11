package mk.ukim.finki.emc.service;

import mk.ukim.finki.emc.model.ActivityLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ActivityLogService {
    Page<ActivityLog> findAll(Pageable pageable);
}
