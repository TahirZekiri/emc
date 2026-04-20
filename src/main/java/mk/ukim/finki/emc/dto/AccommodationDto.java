package mk.ukim.finki.emc.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import mk.ukim.finki.emc.model.enums.AccommodationCategory;
import mk.ukim.finki.emc.model.enums.AccommodationCondition;

@Data
public class AccommodationDto {

    @NotBlank(message = "Accommodation name is required")
    private String name;

    @NotNull(message = "Category is required")
    private AccommodationCategory category;

    @NotNull(message = "Host ID is required")
    private Long hostId;

    @NotNull(message = "Number of rooms is required")
    @Min(value = 1, message = "Number of rooms must be at least 1")
    private Integer numRooms;

    private AccommodationCondition condition;
}
