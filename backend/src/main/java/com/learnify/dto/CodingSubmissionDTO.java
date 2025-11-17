package com.learnify.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public class CodingSubmissionDTO {

    private UUID id;
    private UUID userId;
    private UUID questionId;
    private String language;
    private String stdout;
    private String stderr;
    private String status;
    private LocalDateTime createdAt;

    public CodingSubmissionDTO(UUID id, UUID userId, UUID questionId,
                               String language, String stdout, String stderr,
                               String status, LocalDateTime createdAt) {

        this.id = id;
        this.userId = userId;
        this.questionId = questionId;
        this.language = language;
        this.stdout = stdout;
        this.stderr = stderr;
        this.status = status;
        this.createdAt = createdAt;
    }

    public UUID getId() { return id; }
    public UUID getUserId() { return userId; }
    public UUID getQuestionId() { return questionId; }
    public String getLanguage() { return language; }
    public String getStdout() { return stdout; }
    public String getStderr() { return stderr; }
    public String getStatus() { return status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
