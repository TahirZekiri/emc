package mk.ukim.finki.emc.repository;

import mk.ukim.finki.emc.model.Host;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface HostRepository extends JpaRepository<Host, Long> {

    @EntityGraph(attributePaths = {"country"})
    List<Host> findAll();

    @EntityGraph(attributePaths = {"country"})
    Optional<Host> findById(Long id);
}
