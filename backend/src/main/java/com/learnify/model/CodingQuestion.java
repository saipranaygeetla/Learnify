package com.learnify.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.util.UUID;

@Entity
@Table(name = "coding_questions")
public class CodingQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "subtopic_id", nullable = false)
    @JsonIgnore
    private Subtopic subtopic;

    private String title;

    @Column(length = 10000)
    private String description;

    private String difficulty;

    @Column(length = 5000)
    private String publicTestCases;

    @Column(length = 5000)
    private String hiddenTestCases;

    public CodingQuestion() {}

    public CodingQuestion(Subtopic subtopic, String title, String description, String difficulty,
                          String publicTestCases, String hiddenTestCases) {
        this.subtopic = subtopic;
        this.title = title;
        this.description = description;
        this.difficulty = difficulty;
        this.publicTestCases = publicTestCases;
        this.hiddenTestCases = hiddenTestCases;
    }

    // getters & setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public Subtopic getSubtopic() { return subtopic; }
    public void setSubtopic(Subtopic subtopic) { this.subtopic = subtopic; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getPublicTestCases() { return publicTestCases; }
    public void setPublicTestCases(String publicTestCases) { this.publicTestCases = publicTestCases; }

    public String getHiddenTestCases() { return hiddenTestCases; }
    public void setHiddenTestCases(String hiddenTestCases) { this.hiddenTestCases = hiddenTestCases; }
}
