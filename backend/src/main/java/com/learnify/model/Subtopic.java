package com.learnify.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "subtopics")
public class Subtopic {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "module_id", nullable = false)
    private ModuleEntity module;

    @ManyToOne
    @JoinColumn(name = "domain_id", nullable = false)
    private Domain domain;

    @Column(nullable = false)
    private String title;

    @Column(length = 10000)
    private String content;

    private String videoUrl;

    @Column(name = "order_index")
    private Integer orderIndex;

    @JsonIgnore
    @OneToMany(mappedBy = "subtopic", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<PracticeQuestion> practiceQuestions;

    @JsonIgnore
    @OneToMany(mappedBy = "subtopic", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<CodingQuestion> codingQuestions;

    public Subtopic() {}

    public Subtopic(Domain domain, ModuleEntity module, String title, String content,
                    String videoUrl, Integer orderIndex) {
        this.domain = domain;
        this.module = module;
        this.title = title;
        this.content = content;
        this.videoUrl = videoUrl;
        this.orderIndex = orderIndex;
    }

    // getters & setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public ModuleEntity getModule() { return module; }
    public void setModule(ModuleEntity module) { this.module = module; }

    public Domain getDomain() { return domain; }
    public void setDomain(Domain domain) { this.domain = domain; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public String getVideoUrl() { return videoUrl; }
    public void setVideoUrl(String videoUrl) { this.videoUrl = videoUrl; }

    public Integer getOrderIndex() { return orderIndex; }
    public void setOrderIndex(Integer orderIndex) { this.orderIndex = orderIndex; }

    public List<PracticeQuestion> getPracticeQuestions() { return practiceQuestions; }
    public void setPracticeQuestions(List<PracticeQuestion> practiceQuestions) { this.practiceQuestions = practiceQuestions; }

    public List<CodingQuestion> getCodingQuestions() { return codingQuestions; }
    public void setCodingQuestions(List<CodingQuestion> codingQuestions) { this.codingQuestions = codingQuestions; }
}
