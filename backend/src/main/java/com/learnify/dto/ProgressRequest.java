package com.learnify.dto;

public class ProgressRequest {
    private String userId;
    private String subtopicId;

    public String getUserId() { return userId; }
    public String getSubtopicId() { return subtopicId; }

    public void setUserId(String userId) { this.userId = userId; }
    public void setSubtopicId(String subtopicId) { this.subtopicId = subtopicId; }
}
