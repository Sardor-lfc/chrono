package com.example.demo.service;

import com.example.demo.dto.ProfileResponseDto;
import com.example.demo.dto.ProfileUpdateDto;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class ProfileService {

    private final UserRepository users;
    private final UserDataCleanupService cleanup;
    private final UserCache userCache;

    public ProfileService(UserRepository users, UserDataCleanupService cleanup, UserCache userCache) {
        this.users = users;
        this.cleanup = cleanup;
        this.userCache = userCache;
    }

    public Optional<ProfileResponseDto> get(String email) {
        return users.findByEmail(email).map(this::toDto);
    }

    public boolean update(String email, ProfileUpdateDto dto) {
        Optional<User> found = users.findByEmail(email);
        found.ifPresent(user -> {
            if (dto.getName() != null) user.setName(dto.getName());
            if (dto.getPhotoId() != null) user.setPhotoId(dto.getPhotoId());
            if (dto.getJobTitle() != null) user.setJobTitle(dto.getJobTitle());
            if (dto.getJoinedDate() != null) user.setJoinedDate(dto.getJoinedDate());
            if (dto.getCompany() != null) user.setCompany(dto.getCompany());
            if (dto.getPhoneNumber() != null) user.setPhoneNumber(dto.getPhoneNumber());
            if (dto.getTimezone() != null) user.setTimezone(dto.getTimezone());
            if (dto.getBio() != null) user.setBio(dto.getBio());
            users.save(user);
        });
        return found.isPresent();
    }

    public boolean deleteAccount(String email) {
        Optional<User> found = users.findByEmail(email);
        found.ifPresent(user -> {
            cleanup.deleteAllUserData(user);
            userCache.evict(email);
        });
        return found.isPresent();
    }

    private ProfileResponseDto toDto(User user) {
        ProfileResponseDto profile = new ProfileResponseDto();
        profile.setId(user.getId().toString());
        profile.setName(user.getName());
        profile.setEmail(user.getEmail());
        profile.setPhotoId(user.getPhotoId());
        profile.setJobTitle(user.getJobTitle());
        profile.setJoinedDate(user.getJoinedDate());
        profile.setCompany(user.getCompany());
        profile.setPhoneNumber(user.getPhoneNumber());
        profile.setTimezone(user.getTimezone());
        profile.setBio(user.getBio());
        if (user.getPasswordLastChanged() != null) {
            profile.setPasswordLastChanged(user.getPasswordLastChanged().toString());
        }
        return profile;
    }
}
