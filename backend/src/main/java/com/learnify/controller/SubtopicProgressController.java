package com.learnify.controller;

import com.learnify.dto.ProgressRequest;
import com.learnify.dto.SubtopicProgressDTO;
import com.learnify.service.SubtopicProgressService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/progress")

public class SubtopicProgressController {

    private final SubtopicProgressService service;

    public SubtopicProgressController(SubtopicProgressService service) {
        this.service = service;
    }

    @PostMapping("/complete")
    public ResponseEntity<?> markCompleted(@RequestBody ProgressRequest req) {
        try {
            UUID userId = UUID.fromString(req.getUserId());
            UUID subtopicId = UUID.fromString(req.getSubtopicId());

            boolean success = service.markCompleted(userId, subtopicId);

            return ResponseEntity.ok(Map.of("ok", success));

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Invalid userId or subtopicId"));
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> listCompleted(@PathVariable String userId) {
        try {
            UUID uid = UUID.fromString(userId);
            List<SubtopicProgressDTO> completed = service.getCompleted(uid);
            return ResponseEntity.ok(completed);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Invalid userId"));
        }
    }
}
