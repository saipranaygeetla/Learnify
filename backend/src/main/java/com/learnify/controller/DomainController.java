package com.learnify.controller;

import com.learnify.dto.DomainDTO;
import com.learnify.dto.DomainRequest;
import com.learnify.service.DomainService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/domains")
public class DomainController {

    private final DomainService service;

    public DomainController(DomainService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<?> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Object> getOne(@PathVariable String id) {
        try {
            UUID uuid = UUID.fromString(id);
            return service.getById(uuid)
                    .<ResponseEntity<Object>>map(ResponseEntity::ok)
                    .orElseGet(() -> ResponseEntity.status(404)
                            .body(Map.of("error", "Domain not found")));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid domain id"));
        }
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody DomainRequest req) {
        DomainDTO saved = service.create(req);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable String id) {
        try {
            service.delete(UUID.fromString(id));
            return ResponseEntity.ok(Map.of("message", "Domain deleted"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid UUID"));
        }
    }
}
