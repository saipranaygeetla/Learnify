package com.learnify.dto;

import java.util.UUID;

public class ModuleDTO {
    private UUID id;
    private String title;
    private String description;
    private Integer orderIndex;

    public ModuleDTO(UUID id, String title, String description, Integer orderIndex) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.orderIndex = orderIndex;
    }

    public UUID getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public Integer getOrderIndex() { return orderIndex; }
}
