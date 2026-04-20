package mk.ukim.finki.emc.web;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import mk.ukim.finki.emc.dto.AccommodationDto;
import mk.ukim.finki.emc.model.Accommodation;
import mk.ukim.finki.emc.service.AccommodationService;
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
    @Operation(summary = "Get all accommodations")
    public ResponseEntity<List<Accommodation>> findAll() {
        return ResponseEntity.ok(accommodationService.findAll());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get accommodation by ID")
    public ResponseEntity<Accommodation> findById(@PathVariable Long id) {
        return ResponseEntity.ok(accommodationService.findById(id));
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
    @Operation(summary = "Delete accommodation (only if condition is BAD)")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        accommodationService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/rent")
    @Operation(summary = "Mark accommodation as rented")
    public ResponseEntity<Accommodation> markAsRented(@PathVariable Long id) {
        return ResponseEntity.ok(accommodationService.markAsRented(id));
    }
}
