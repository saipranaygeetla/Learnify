package com.learnify.dto;

import java.util.UUID;

public class PracticeQuestionDTO {
    private UUID id;
    private String question;
    private String optionA, optionB, optionC, optionD;

    public PracticeQuestionDTO(UUID id, String question, String optionA, String optionB, String optionC, String optionD) {
        this.id = id;
        this.question = question;
        this.optionA = optionA;
        this.optionB = optionB;
        this.optionC = optionC;
        this.optionD = optionD;
    }
    public UUID getId() { return id; }
    public String getQuestion() { return question; }
    public String getOptionA() { return optionA; }
    public String getOptionB() { return optionB; }
    public String getOptionC() { return optionC; }
    public String getOptionD() { return optionD; }
}
