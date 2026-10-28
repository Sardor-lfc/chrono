package com.example.backend.timer;

import java.time.Instant;

public class StopTimerRequest {

    private Instant stoppedAt;

    public Instant getStoppedAt() {
        return stoppedAt;
    }

    public void setStoppedAt(Instant stoppedAt) {
        this.stoppedAt = stoppedAt;
    }
}
