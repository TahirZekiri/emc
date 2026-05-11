package mk.ukim.finki.emc.scheduler;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class MaterializedViewRefreshScheduler {

    private final JdbcTemplate jdbcTemplate;

    @Scheduled(fixedRateString = "${app.materialized-view.refresh-interval-ms:60000}")
    public void refreshAccommodationStats() {
        jdbcTemplate.execute("REFRESH MATERIALIZED VIEW accommodation_stats");
        log.info("Materialized view 'accommodation_stats' refreshed successfully");
    }
}
