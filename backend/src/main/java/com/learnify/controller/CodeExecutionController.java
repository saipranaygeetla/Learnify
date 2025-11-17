package com.learnify.controller;

import com.learnify.dto.CodeRunRequest;
import com.learnify.service.CodeExecutionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/code")
public class CodeExecutionController {

    private final CodeExecutionService service;

    public CodeExecutionController(CodeExecutionService service) {
        this.service = service;
    }

    @PostMapping("/run")
    public ResponseEntity<?> run(@RequestBody CodeRunRequest req) {
        try {
            return ResponseEntity.ok(
                    service.run(req.getLanguage(), req.getSource(), req.getStdin())
            );
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(
                    java.util.Map.of("error", e.getMessage())
            );
        }
    }
}
