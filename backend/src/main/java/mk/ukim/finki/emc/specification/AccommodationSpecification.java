package mk.ukim.finki.emc.specification;

import mk.ukim.finki.emc.model.Accommodation;
import mk.ukim.finki.emc.model.enums.AccommodationCategory;
import org.springframework.data.jpa.domain.Specification;

public class AccommodationSpecification {

    private AccommodationSpecification() {}

    public static Specification<Accommodation> hasCategory(AccommodationCategory category) {
        return (root, query, cb) ->
                category == null ? null : cb.equal(root.get("category"), category);
    }

    public static Specification<Accommodation> hasHost(Long hostId) {
        return (root, query, cb) ->
                hostId == null ? null : cb.equal(root.get("host").get("id"), hostId);
    }

    public static Specification<Accommodation> hasCountry(Long countryId) {
        return (root, query, cb) ->
                countryId == null ? null : cb.equal(root.get("host").get("country").get("id"), countryId);
    }

    public static Specification<Accommodation> hasMinRooms(Integer minRooms) {
        return (root, query, cb) ->
                minRooms == null ? null : cb.greaterThanOrEqualTo(root.get("numRooms"), minRooms);
    }

    public static Specification<Accommodation> hasMaxRooms(Integer maxRooms) {
        return (root, query, cb) ->
                maxRooms == null ? null : cb.lessThanOrEqualTo(root.get("numRooms"), maxRooms);
    }

    public static Specification<Accommodation> hasAvailableRooms(Boolean filter) {
        return (root, query, cb) ->
                Boolean.TRUE.equals(filter) ? cb.greaterThan(root.get("availableRooms"), 0) : null;
    }
}
