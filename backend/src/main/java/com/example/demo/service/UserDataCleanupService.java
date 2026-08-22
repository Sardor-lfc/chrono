package com.example.demo.service;

import com.example.demo.model.User;
import com.example.demo.repository.*;
import com.example.backend.PaymentMethodRepository;
import com.example.backend.notification.NotificationRepository;
import com.example.backend.gamification.repository.UserAchievementProgressRepository;
import com.example.backend.gamification.repository.UserChallengeProgressRepository;
import com.example.backend.wellness.TeamMemberWorkLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserDataCleanupService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserSessionRepository userSessionRepository;

    @Autowired
    private UserNotificationSettingsRepository notificationSettingsRepository;

    @Autowired
    private UserBackupSettingsRepository backupSettingsRepository;

    @Autowired
    private UserDataPrivacySettingsRepository privacySettingsRepository;

    @Autowired
    private UserTeamSettingsRepository teamSettingsRepository;

    @Autowired
    private UserThemePreferenceRepository themePreferenceRepository;

    @Autowired
    private CustomThemeRepository customThemeRepository;

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private PaymentMethodRepository paymentMethodRepository;

    @Autowired
    private UserAchievementProgressRepository achievementProgressRepository;

    @Autowired
    private UserChallengeProgressRepository challengeProgressRepository;

    @Autowired
    private TeamMemberWorkLogRepository workLogRepository;

    @Transactional
    public void deleteAllUserData(User user) {
        Long userId = user.getId();
        String email = user.getEmail();

        // delete user settings
        notificationSettingsRepository.deleteByUserId(userId);
        backupSettingsRepository.deleteByUserId(userId);
        privacySettingsRepository.deleteByUserId(userId);
        teamSettingsRepository.deleteByUserId(userId);

        // delete sessions
        userSessionRepository.deleteByUserId(userId);

        // delete theme data
        themePreferenceRepository.deleteByUserEmail(email);
        customThemeRepository.deleteByUserEmail(email);

        // delete notifications
        notificationRepository.deleteByUserEmail(email);

        // delete payment methods
        paymentMethodRepository.deleteByUserId(userId.toString());

        // delete hours logged against this owners teammates
        workLogRepository.deleteByOwnerEmail(email);

        // delete gamification progress
        achievementProgressRepository.deleteByUser(user);
        challengeProgressRepository.deleteByUser(user);

        // finally delete the user
        userRepository.delete(user);
    }
}
