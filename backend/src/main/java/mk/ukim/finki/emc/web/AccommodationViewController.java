package mk.ukim.finki.emc.web;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import mk.ukim.finki.emc.model.AccommodationStatsView;
import mk.ukim.finki.emc.model.AccommodationSummaryView;
import mk.ukim.finki.emc.repository.AccommodationStatsRepository;
import mk.ukim.finki.emc.repository.AccommodationSummaryViewRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/accommodation-views")
@RequiredArgsConstructor
@Tag(name = "Accommodation Views", description = "Database view and materialized view endpoints")
public class AccommodationViewController {

    private final AccommodationSummaryViewRepository summaryViewRepository;
    private final AccommodationStatsRepository statsRepository;

    @GetMapping("/summary")
    @Operation(summary = "Get all accommodations from the database view (id, name, category, rooms, host full name, country)")
    public ResponseEntity<List<AccommodationSummaryView>> getSummary() {
        return ResponseEntity.ok(summaryViewRepository.findAll());
    }

    @GetMapping("/stats")
    @Operation(summary = "Get accommodation statistics from materialized view (aggregated by category)")
    public ResponseEntity<List<AccommodationStatsView>> getStats() {
        return ResponseEntity.ok(statsRepository.findAll());
    }
}
