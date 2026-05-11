package mk.ukim.finki.emc.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class HostDto {

    @NotBlank(message = "Host name is required")
    private String name;

    @NotBlank(message = "Host surname is required")
    private String surname;

    @NotNull(message = "Country ID is required")
    private Long countryId;
}
