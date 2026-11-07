package com.example.backend;

import org.springframework.stereotype.Component;

@Component
public class TeamMemberMapper {

    public TeamMemberDTO toDto(TeamMember entity) {
        TeamMemberDTO dto = new TeamMemberDTO();
        dto.setId(entity.getId());
        dto.setFirstName(entity.getFirstName());
        dto.setEmail(entity.getEmail());
        dto.setTeamOfWork(entity.getTeamOfWork());
        dto.setDateAdded(entity.getDateAdded());
        dto.setStatus(entity.getStatus());
        dto.setCurrentTask(entity.getCurrentTask());
        dto.setHoursToday(entity.getHoursToday());
        dto.setWorkload(entity.getWorkload());
        dto.setLastSeen(entity.getLastSeen());
        dto.setAvatar(entity.getAvatar());
        return dto;
    }

    public TeamMember toEntity(TeamMemberDTO dto) {
        TeamMember entity = new TeamMember();
        entity.setId(dto.getId());
        entity.setFirstName(dto.getFirstName());
        entity.setEmail(dto.getEmail());
        entity.setTeamOfWork(dto.getTeamOfWork());
        entity.setDateAdded(dto.getDateAdded());
        entity.setStatus(dto.getStatus());
        entity.setCurrentTask(dto.getCurrentTask());
        entity.setHoursToday(dto.getHoursToday());
        entity.setWorkload(dto.getWorkload());
        entity.setLastSeen(dto.getLastSeen());
        entity.setAvatar(dto.getAvatar());
        return entity;
    }
}
