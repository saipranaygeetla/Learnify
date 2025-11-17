package com.learnify.dto;

public class CodeRunRequest {
    private String language;
    private String source;
    private String stdin;

    public String getLanguage() { return language; }
    public String getSource() { return source; }
    public String getStdin() { return stdin; }

    public void setLanguage(String language) { this.language = language; }
    public void setSource(String source) { this.source = source; }
    public void setStdin(String stdin) { this.stdin = stdin; }
}
