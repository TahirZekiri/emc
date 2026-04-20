package mk.ukim.finki.emc.web;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import mk.ukim.finki.emc.dto.AccommodationDto;
import mk.ukim.finki.emc.dto.AccommodationShortDto;
import mk.ukim.finki.emc.model.Accommodation;
import mk.ukim.finki.emc.model.enums.AccommodationCategory;
import mk.ukim.finki.emc.projection.AccommodationDetailedProjection;
import mk.ukim.finki.emc.projection.AccommodationShortProjection;
import mk.ukim.finki.emc.service.AccommodationService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/accommodations")
@RequiredArgsConstructor
@Tag(name = "Accommodations", description = "Accommodation rental management endpoints")
public class AccommodationController {

    private final AccommodationService accommodationService;

    @GetMapping
    @Operation(summary = "List accommodations with pagination, sorting, and filtering",
            description = "Supports filters: category, hostId, countryId, minRooms, maxRooms, hasAvailableRooms. " +
                    "Sort by 'name' or 'createdAt'. Returns AccommodationShortDto page.")
    public ResponseEntity<Page<AccommodationShortDto>> findAll(
            @RequestParam(required = false) AccommodationCategory category,
            @RequestParam(required = false) Long hostId,
            @RequestParam(required = false) Long countryId,
            @RequestParam(required = false) Integer minRooms,
            @RequestParam(required = false) Integer maxRooms,
            @RequestParam(required = false) Boolean hasAvailableRooms,
            @PageableDefault(size = 10, sort = "name") Pageable pageable) {
        return ResponseEntity.ok(
                accommodationService.findAll(category, hostId, countryId, minRooms, maxRooms, hasAvailableRooms, pageable));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get accommodation by ID (uses EntityGraph to load host + country in one query)")
    public ResponseEntity<Accommodation> findById(@PathVariable Long id) {
        return ResponseEntity.ok(accommodationService.findWithDetailsById(id));
    }

    @GetMapping("/projections/short")
    @Operation(summary = "Get all accommodations as short projection (id, name, category, numRooms, availableRooms)")
    public ResponseEntity<List<AccommodationShortProjection>> findAllShort() {
        return ResponseEntity.ok(accommodationService.findAllShortProjections());
    }

    @GetMapping("/projections/detailed")
    @Operation(summary = "Get all accommodations as detailed projection (includes host name/surname and country)")
    public ResponseEntity<List<AccommodationDetailedProjection>> findAllDetailed() {
        return ResponseEntity.ok(accommodationService.findAllDetailedProjections());
    }

    @PostMapping
    @Operation(summary = "Add a new accommodation")
    public ResponseEntity<Accommodation> create(@Valid @RequestBody AccommodationDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(accommodationService.create(dto));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update an existing accommodation")
    public ResponseEntity<Accommodation> update(@PathVariable Long id, @Valid @RequestBody AccommodationDto dto) {
        return ResponseEntity.ok(accommodationService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete accommodation (only allowed if condition is BAD)")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        accommodationService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/rent")
    @Operation(summary = "Rent one room — decrements availableRooms, publishes events, logs activity")
    public ResponseEntity<Accommodation> markAsRented(@PathVariable Long id) {
        return ResponseEntity.ok(accommodationService.markAsRented(id));
    }
}
