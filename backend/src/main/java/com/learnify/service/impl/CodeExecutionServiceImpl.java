package com.learnify.service.impl;

import com.learnify.service.CodeExecutionService;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class CodeExecutionServiceImpl implements CodeExecutionService {

    @Override
    public Map<String, Object> run(String language, String source, String stdin) {
        // STUB: do not execute user code here.
        // Return a simulated response for development.
        Map<String,Object> out = new HashMap<>();
        out.put("status", "OK");
        out.put("stdout", "Simulated output for language=" + language);
        out.put("stderr", "");
        out.put("exitCode", 0);
        return out;
    }
}
