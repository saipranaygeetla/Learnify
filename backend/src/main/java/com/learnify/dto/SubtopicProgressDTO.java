package com.learnify.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public class SubtopicProgressDTO {
    private UUID id;
    private UUID subtopicId;
    private String status;
    private LocalDateTime createdAt;

    public SubtopicProgressDTO(UUID id, UUID subtopicId, String status, LocalDateTime createdAt) {
        this.id = id;
        this.subtopicId = subtopicId;
        this.status = status;
        this.createdAt = createdAt;
    }

    public UUID getId() { return id; }
    public UUID getSubtopicId() { return subtopicId; }
    public String getStatus() { return status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
