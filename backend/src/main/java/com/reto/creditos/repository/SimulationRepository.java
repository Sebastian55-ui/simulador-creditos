package com.reto.creditos.repository;

import com.reto.creditos.entity.Simulation;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;

public interface SimulationRepository extends JpaRepository<Simulation, Long> {
    List<Simulation> findByClientNameContainingIgnoreCaseAndCreatedAtGreaterThanEqualAndCreatedAtLessThanOrderByCreatedAtDesc(
            String clientName, LocalDateTime start, LocalDateTime end);
}
