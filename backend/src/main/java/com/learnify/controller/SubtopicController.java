package com.learnify.controller;

import com.learnify.dto.SubtopicDTO;
import com.learnify.service.SubtopicService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/subtopics")
public class SubtopicController {

    private final SubtopicService service;

    public SubtopicController(SubtopicService service) {
        this.service = service;
    }

    // 1️⃣ Get subtopics by Domain (optional)
    @GetMapping("/by-domain/{domainId}")
    public ResponseEntity<?> getByDomain(@PathVariable String domainId) {
        try {
            UUID id = UUID.fromString(domainId);
            return ResponseEntity.ok(service.getByDomain(id));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid domainId"));
        }
    }

    // 2️⃣ Get subtopics by Module (main API)
    @GetMapping("/by-module/{moduleId}")
    public ResponseEntity<?> getByModule(@PathVariable String moduleId) {
        try {
            UUID mid = UUID.fromString(moduleId);
            return ResponseEntity.ok(service.getByModule(mid));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid moduleId"));
        }
    }

    // 3️⃣ Get one subtopic
    @GetMapping("/{id}")
    public ResponseEntity<Object> getOne(@PathVariable String id) {
        try {
            UUID sid = UUID.fromString(id);
            return service.getOne(sid)
                    .<ResponseEntity<Object>>map(ResponseEntity::ok)
                    .orElseGet(() -> ResponseEntity.status(404)
                            .body(Map.of("error", "Subtopic not found")));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid subtopic id"));
        }
    }
}
