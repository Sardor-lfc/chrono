package com.example.backend.voice;

/**
 * A time entry pulled out of a spoken sentence. This is a proposal the user
 * confirms before it gets saved, so it doubles as the request body for the
 * confirm/log call.
 */
public class ParsedTimeEntry {

    private String category;
    private String startTime;   // HH:mm
    private String endTime;     // HH:mm
    private String date;        // YYYY-MM-DD
    private double hours;
    private boolean matchedExisting;  // true when category lines up with one the user already uses
    private String note;        // short explanation when we had to guess

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getStartTime() { return startTime; }
    public void setStartTime(String startTime) { this.startTime = startTime; }

    public String getEndTime() { return endTime; }
    public void setEndTime(String endTime) { this.endTime = endTime; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    public double getHours() { return hours; }
    public void setHours(double hours) { this.hours = hours; }

    public boolean isMatchedExisting() { return matchedExisting; }
    public void setMatchedExisting(boolean matchedExisting) { this.matchedExisting = matchedExisting; }

    public String getNote() { return note; }
    public void setNote(String note) { this.note = note; }
}
