package com.example.backend.wellness;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface TeamMemberWorkLogRepository extends JpaRepository<TeamMemberWorkLog, Long> {

    List<TeamMemberWorkLog> findByOwnerEmailAndWorkDateBetween(String ownerEmail, LocalDate from, LocalDate to);

    List<TeamMemberWorkLog> findByTeamMemberIdAndOwnerEmailAndWorkDateBetweenOrderByWorkDateDescStartTimeAsc(
            Long teamMemberId, String ownerEmail, LocalDate from, LocalDate to);

    Optional<TeamMemberWorkLog> findByIdAndOwnerEmail(Long id, String ownerEmail);

    @Modifying
    @Query("DELETE FROM TeamMemberWorkLog l WHERE l.teamMemberId = :memberId AND l.ownerEmail = :ownerEmail")
    void deleteForMember(@Param("memberId") Long memberId, @Param("ownerEmail") String ownerEmail);

    @Modifying
    @Query("DELETE FROM TeamMemberWorkLog l WHERE l.ownerEmail = :ownerEmail")
    void deleteByOwnerEmail(@Param("ownerEmail") String ownerEmail);
}
