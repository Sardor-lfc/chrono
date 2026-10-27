package com.example.backend.calendar;

import java.net.URI;

public record CalendarFeedDTO(Long id, String name, String source) {

    public static CalendarFeedDTO from(CalendarFeed feed) {
        String host;
        try {
            host = URI.create(feed.getUrl()).getHost();
        } catch (IllegalArgumentException err) {
            host = null;
        }
        return new CalendarFeedDTO(feed.getId(), feed.getName(), host);
    }
}
