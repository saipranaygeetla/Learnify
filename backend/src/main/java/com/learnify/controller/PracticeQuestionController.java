package com.learnify.controller;

import com.learnify.dto.PracticeQuestionDTO;
import com.learnify.service.PracticeQuestionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/practice")
public class PracticeQuestionController {

    private final PracticeQuestionService service;

    public PracticeQuestionController(PracticeQuestionService service) {
        this.service = service;
    }

    @GetMapping("/{subtopicId}")
    public ResponseEntity<?> getPractice(@PathVariable String subtopicId) {
        try {
            UUID id = UUID.fromString(subtopicId);
            return ResponseEntity.ok(service.getBySubtopic(id));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid subtopicId"));
        }
    }
}
