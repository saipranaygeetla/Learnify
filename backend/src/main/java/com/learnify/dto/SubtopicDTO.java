package com.learnify.dto;

import java.util.UUID;

public class SubtopicDTO {
    private UUID id;
    private String title;
    private String content;
    private String videoUrl;
    private Integer orderIndex;

    public SubtopicDTO(UUID id, String title, String content, String videoUrl, Integer orderIndex) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.videoUrl = videoUrl;
        this.orderIndex = orderIndex;
    }

    public UUID getId() { return id; }
    public String getTitle() { return title; }
    public String getContent() { return content; }
    public String getVideoUrl() { return videoUrl; }
    public Integer getOrderIndex() { return orderIndex; }
}
