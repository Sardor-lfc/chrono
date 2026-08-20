package com.example.backend.wellness;

import com.example.backend.time.TimeMath;

import java.util.List;

// wire shapes for the wellness endpoints. keepng them together beats eight tiny files
public final class WellnessDTOs {

    private WellnessDTOs() {
    }

    public record Factor(
            String id,
            String name,
            double value,
            double threshold,
            String unit,
            String impact,
            String description) {
    }

    public record TrendPoint(
            String date,
            int score,
            double workHours,
            double overtimeHours) {
    }

    public record Alert(
            String id,
            String type,
            String severity,
            String message,
            String detectedAt) {
    }

    public record MemberWellness(
            String id,
            String name,
            String email,
            String avatar,
            String department,
            boolean self,
            int wellnessScore,
            int previousScore,
            String riskLevel,
            double trackedHours,
            int loggedDays,
            List<Factor> riskFactors,
            List<TrendPoint> trends,
            List<String> recommendations,
            List<Alert> alerts,
            String lastUpdated) {
    }

    public record RiskFactorCount(String name, int count) {
    }

    public record TeamStats(
            int averageScore,
            int atRiskCount,
            int criticalCount,
            int healthyCount,
            int totalMembers,
            int scoreChange,
            int membersWithoutData,
            List<RiskFactorCount> topRiskFactors) {
    }

    public record TeamBoard(
            List<MemberWellness> members,
            TeamStats stats,
            String generatedAt) {
    }

    public record WorkLogView(
            Long id,
            Long teamMemberId,
            String workDate,
            String startTime,
            String endTime,
            String projectName,
            String note,
            double hours) {

        static WorkLogView of(TeamMemberWorkLog log) {
            return new WorkLogView(
                    log.getId(),
                    log.getTeamMemberId(),
                    log.getWorkDate().toString(),
                    log.getStartTime(),
                    log.getEndTime(),
                    log.getProjectName(),
                    log.getNote(),
                    TimeMath.roundHours(TimeMath.hoursBetween(log.getStartTime(), log.getEndTime())));
        }
    }

    public static class WorkLogRequest {
        private String workDate;
        private String startTime;
        private String endTime;
        private String projectName;
        private String note;

        public String getWorkDate() { return workDate; }
        public void setWorkDate(String workDate) { this.workDate = workDate; }

        public String getStartTime() { return startTime; }
        public void setStartTime(String startTime) { this.startTime = startTime; }

        public String getEndTime() { return endTime; }
        public void setEndTime(String endTime) { this.endTime = endTime; }

        public String getProjectName() { return projectName; }
        public void setProjectName(String projectName) { this.projectName = projectName; }

        public String getNote() { return note; }
        public void setNote(String note) { this.note = note; }
    }
}
