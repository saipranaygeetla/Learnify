package com.learnify.service;

import com.learnify.dto.DomainDTO;
import com.learnify.dto.DomainRequest;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface DomainService {
    List<DomainDTO> getAll();
    Optional<DomainDTO> getById(UUID id);
    DomainDTO create(DomainRequest req);
    void delete(UUID id);
}
