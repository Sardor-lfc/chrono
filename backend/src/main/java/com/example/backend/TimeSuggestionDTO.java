package com.example.backend;

public class TimeSuggestionDTO {

    private String patternKey;
    private String project;
    private String category;
    private String suggestedStartTime;
    private String suggestedEndTime;
    private double avgDurationHours;
    private int occurrences;
    private int totalWeeksAnalyzed;
    private double confidence;
    private String dayOfWeek;
    private String description;

    public TimeSuggestionDTO() {}

    public String getPatternKey() { return patternKey; }
    public void setPatternKey(String patternKey) { this.patternKey = patternKey; }

    public String getProject() { return project; }
    public void setProject(String project) { this.project = project; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getSuggestedStartTime() { return suggestedStartTime; }
    public void setSuggestedStartTime(String suggestedStartTime) { this.suggestedStartTime = suggestedStartTime; }

    public String getSuggestedEndTime() { return suggestedEndTime; }
    public void setSuggestedEndTime(String suggestedEndTime) { this.suggestedEndTime = suggestedEndTime; }

    public double getAvgDurationHours() { return avgDurationHours; }
    public void setAvgDurationHours(double avgDurationHours) { this.avgDurationHours = avgDurationHours; }

    public int getOccurrences() { return occurrences; }
    public void setOccurrences(int occurrences) { this.occurrences = occurrences; }

    public int getTotalWeeksAnalyzed() { return totalWeeksAnalyzed; }
    public void setTotalWeeksAnalyzed(int totalWeeksAnalyzed) { this.totalWeeksAnalyzed = totalWeeksAnalyzed; }

    public double getConfidence() { return confidence; }
    public void setConfidence(double confidence) { this.confidence = confidence; }

    public String getDayOfWeek() { return dayOfWeek; }
    public void setDayOfWeek(String dayOfWeek) { this.dayOfWeek = dayOfWeek; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
