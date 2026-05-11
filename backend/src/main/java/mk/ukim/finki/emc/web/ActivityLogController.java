package mk.ukim.finki.emc.web;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import mk.ukim.finki.emc.model.ActivityLog;
import mk.ukim.finki.emc.service.ActivityLogService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/activity-log")
@RequiredArgsConstructor
@Tag(name = "Activity Log", description = "Rental activity log endpoints")
public class ActivityLogController {

    private final ActivityLogService activityLogService;

    @GetMapping
    @Operation(summary = "Get all activity log entries with pagination")
    public ResponseEntity<Page<ActivityLog>> findAll(
            @PageableDefault(size = 20, sort = "eventTime") Pageable pageable) {
        return ResponseEntity.ok(activityLogService.findAll(pageable));
    }
}
