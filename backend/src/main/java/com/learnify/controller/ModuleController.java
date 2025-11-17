package com.learnify.controller;

import com.learnify.dto.ModuleDTO;
import com.learnify.service.ModuleService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/modules")
public class ModuleController {

    private final ModuleService service;

    public ModuleController(ModuleService service) {
        this.service = service;
    }

    @GetMapping("/by-domain/{domainId}")
    public ResponseEntity<?> getByDomain(@PathVariable String domainId) {
        try {
            UUID id = UUID.fromString(domainId);
            return ResponseEntity.ok(service.getByDomain(id));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid domainId"));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<Object> getOne(@PathVariable String id) {
        try {
            UUID mid = UUID.fromString(id);
            return service.getOne(mid)
                    .<ResponseEntity<Object>>map(ResponseEntity::ok)
                    .orElseGet(() -> ResponseEntity.status(404)
                            .body(Map.of("error", "Module not found")));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid module id"));
        }
    }
}
