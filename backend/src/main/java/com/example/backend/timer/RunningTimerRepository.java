package com.example.backend.timer;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RunningTimerRepository extends JpaRepository<RunningTimer, Long> {

    Optional<RunningTimer> findByUserEmail(String userEmail);

    void deleteByUserEmail(String userEmail);

    List<RunningTimer> findByStartedAtBefore(Instant cutoff);
}
