package com.learnify.controller;

import com.learnify.service.CodingQuestionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/coding")
public class CodingQuestionController {

    private final CodingQuestionService service;

    public CodingQuestionController(CodingQuestionService service) {
        this.service = service;
    }

    @GetMapping("/{subtopicId}")
    public ResponseEntity<?> getCoding(@PathVariable String subtopicId) {
        try {
            UUID id = UUID.fromString(subtopicId);
            return ResponseEntity.ok(service.getBySubtopic(id));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Invalid subtopicId"));
        }
    }
}
