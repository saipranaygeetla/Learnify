package com.learnify.dto;

import java.util.UUID;

public class DomainDTO {
    private UUID id;
    private String name;
    private String description;
    private String imageUrl;

    public DomainDTO(UUID id, String name, String description, String imageUrl) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.imageUrl = imageUrl;
    }

    public java.util.UUID getId() { return id; }
    public String getName() { return name; }
    public String getDescription() { return description; }
    public String getImageUrl() { return imageUrl; }
}
