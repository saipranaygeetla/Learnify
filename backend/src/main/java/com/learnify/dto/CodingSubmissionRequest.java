package com.learnify.dto;

public class CodingSubmissionRequest {

    private String userId;
    private String questionId;
    private String language;
    private String source;
    private String stdin;

    public String getUserId() { return userId; }
    public String getQuestionId() { return questionId; }
    public String getLanguage() { return language; }
    public String getSource() { return source; }
    public String getStdin() { return stdin; }

    public void setUserId(String userId) { this.userId = userId; }
    public void setQuestionId(String questionId) { this.questionId = questionId; }
    public void setLanguage(String language) { this.language = language; }
    public void setSource(String source) { this.source = source; }
    public void setStdin(String stdin) { this.stdin = stdin; }
}
