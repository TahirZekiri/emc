package mk.ukim.finki.emc.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CountryDto {

    @NotBlank(message = "Country name is required")
    private String name;

    @NotBlank(message = "Continent is required")
    private String continent;
}
