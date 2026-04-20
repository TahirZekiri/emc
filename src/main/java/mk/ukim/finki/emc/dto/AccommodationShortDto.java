package mk.ukim.finki.emc.dto;

import lombok.Data;
import mk.ukim.finki.emc.model.Accommodation;
import mk.ukim.finki.emc.model.enums.AccommodationCategory;
import mk.ukim.finki.emc.model.enums.AccommodationCondition;

@Data
public class AccommodationShortDto {
    private Long id;
    private String name;
    private AccommodationCategory category;
    private AccommodationCondition condition;
    private Integer numRooms;
    private Integer availableRooms;
    private Boolean isRented;

    public static AccommodationShortDto from(Accommodation a) {
        AccommodationShortDto dto = new AccommodationShortDto();
        dto.setId(a.getId());
        dto.setName(a.getName());
        dto.setCategory(a.getCategory());
        dto.setCondition(a.getCondition());
        dto.setNumRooms(a.getNumRooms());
        dto.setAvailableRooms(a.getAvailableRooms());
        dto.setIsRented(a.getIsRented());
        return dto;
    }
}
