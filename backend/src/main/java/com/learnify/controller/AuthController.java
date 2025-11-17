package com.learnify.controller;

import com.learnify.dto.LoginRequest;
import com.learnify.dto.RegisterRequest;
import com.learnify.dto.UserResponseDTO;
import com.learnify.model.User;
import com.learnify.security.JwtUtil;
import com.learnify.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")

public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req) {
        if (userService.findByEmail(req.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email already exists"));
        }

        User saved = userService.register(req);

        UserResponseDTO dto = new UserResponseDTO(
                saved.getId(), saved.getName(), saved.getEmail(), saved.getRoles()
        );

        return ResponseEntity.ok(dto);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {

        String email = req.getEmail().toLowerCase().trim();

        var userOpt = userService.findByEmail(email);
        if (userOpt.isEmpty())
            return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));

        User u = userOpt.get();

        if (!userService.checkPassword(u, req.getPassword()))
            return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));

        String token = JwtUtil.generateToken(u.getEmail(), 24L * 60 * 60 * 1000);

        UserResponseDTO dto = new UserResponseDTO(
                u.getId(), u.getName(), u.getEmail(), u.getRoles()
        );

        return ResponseEntity.ok(Map.of(
                "token", token,
                "user", dto
        ));
    }
}
