package com.learnify.controller;

import com.learnify.dto.UserResponseDTO;
import com.learnify.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository repo;

    public UserController(UserRepository repo) {
        this.repo = repo;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Object> getOne(@PathVariable String id) {
        try {
            return repo.findById(UUID.fromString(id))
                    .map(user -> new UserResponseDTO(
                            user.getId(),
                            user.getFullName(),
                            user.getEmail(),
                            null
                    ))
                    .<ResponseEntity<Object>>map(ResponseEntity::ok)
                    .orElseGet(() -> ResponseEntity.status(404)
                            .body(Map.of("error", "User not found")));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid UUID"));
        }
    }
}
