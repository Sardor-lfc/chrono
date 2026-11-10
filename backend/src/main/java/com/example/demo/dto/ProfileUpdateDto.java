package com.example.demo.dto;

import java.time.LocalDate;

public class ProfileUpdateDto {
    private String name;
    private String photoId;
    private String jobTitle;
    private LocalDate joinedDate;
    private String company;
    private String phoneNumber;
    private String timezone;
    private String bio;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getPhotoId() { return photoId; }
    public void setPhotoId(String photoId) { this.photoId = photoId; }

    public String getJobTitle() { return jobTitle; }
    public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }

    public LocalDate getJoinedDate() { return joinedDate; }
    public void setJoinedDate(LocalDate joinedDate) { this.joinedDate = joinedDate; }

    public String getCompany() { return company; }
    public void setCompany(String company) { this.company = company; }

    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }

    public String getTimezone() { return timezone; }
    public void setTimezone(String timezone) { this.timezone = timezone; }

    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }
}
