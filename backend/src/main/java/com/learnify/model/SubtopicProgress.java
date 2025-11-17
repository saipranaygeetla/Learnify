package com.learnify.model;

import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "subtopic_progress", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"user_id", "subtopic_id"})
})
public class SubtopicProgress {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "subtopic_id", nullable = false)
    private Subtopic subtopic;

    private String status = "COMPLETED";

    private LocalDateTime completedAt = LocalDateTime.now();

    public SubtopicProgress() {}

    public SubtopicProgress(User user, Subtopic subtopic, String status) {
        this.user = user;
        this.subtopic = subtopic;
        this.status = status;
        this.completedAt = LocalDateTime.now();
    }

    // getters & setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Subtopic getSubtopic() { return subtopic; }
    public void setSubtopic(Subtopic subtopic) { this.subtopic = subtopic; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getCompletedAt() { return completedAt; }
    public void setCompletedAt(LocalDateTime completedAt) { this.completedAt = completedAt; }
}
