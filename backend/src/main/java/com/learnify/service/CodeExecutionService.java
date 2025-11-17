package com.learnify.service;

import java.util.Map;

public interface CodeExecutionService {
    Map<String, Object> run(String language, String source, String stdin);
}
