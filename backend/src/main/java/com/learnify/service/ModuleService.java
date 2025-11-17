package com.learnify.service;

import com.learnify.dto.ModuleDTO;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ModuleService {
    List<ModuleDTO> getByDomain(UUID domainId);
    Optional<ModuleDTO> getOne(UUID id);
}
