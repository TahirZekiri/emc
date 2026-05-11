package mk.ukim.finki.emc.web;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import mk.ukim.finki.emc.dto.HostDto;
import mk.ukim.finki.emc.model.Host;
import mk.ukim.finki.emc.service.HostService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hosts")
@RequiredArgsConstructor
@Tag(name = "Hosts", description = "Host management endpoints")
public class HostController {

    private final HostService hostService;

    @GetMapping
    @Operation(summary = "Get all hosts")
    public ResponseEntity<List<Host>> findAll() {
        return ResponseEntity.ok(hostService.findAll());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get host by ID")
    public ResponseEntity<Host> findById(@PathVariable Long id) {
        return ResponseEntity.ok(hostService.findById(id));
    }

    @PostMapping
    @Operation(summary = "Create a new host")
    public ResponseEntity<Host> create(@Valid @RequestBody HostDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(hostService.create(dto));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update an existing host")
    public ResponseEntity<Host> update(@PathVariable Long id, @Valid @RequestBody HostDto dto) {
        return ResponseEntity.ok(hostService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a host")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        hostService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
