package com.learnify.controller;

import com.learnify.dto.CodingSubmissionDTO;
import com.learnify.dto.CodingSubmissionRequest;
import com.learnify.service.CodingSubmissionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/submissions")
public class CodingSubmissionController {

    private final CodingSubmissionService submissionService;

    public CodingSubmissionController(CodingSubmissionService submissionService) {
        this.submissionService = submissionService;
    }

    @GetMapping("/latest")
    public ResponseEntity<?> getLatest() {
        List<CodingSubmissionDTO> list = submissionService.getLatest();
        return ResponseEntity.ok(list);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getByUser(@PathVariable String userId) {
        try {
            UUID uid = UUID.fromString(userId);
            return ResponseEntity.ok(submissionService.getByUser(uid));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid userId"));
        }
    }

    @PostMapping
    public ResponseEntity<?> submit(@RequestBody CodingSubmissionRequest request) {
        try {
            CodingSubmissionDTO dto = submissionService.createSubmission(request);
            return ResponseEntity.ok(dto);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
