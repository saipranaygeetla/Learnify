package com.learnify.service;

import com.learnify.dto.RegisterRequest;
import com.learnify.model.User;

import java.util.Optional;
import java.util.UUID;

public interface UserService {
    Optional<User> findByEmail(String email);
    User register(RegisterRequest req);
    boolean checkPassword(User user, String rawPassword);
    Optional<User> findById(UUID id);
}
