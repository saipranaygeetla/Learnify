package com.learnify.service.impl;

import com.learnify.dto.ModuleDTO;
import com.learnify.model.Domain;
import com.learnify.model.ModuleEntity;
import com.learnify.repository.DomainRepository;
import com.learnify.repository.ModuleRepository;
import com.learnify.service.ModuleService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class ModuleServiceImpl implements ModuleService {

    private final ModuleRepository moduleRepo;
    private final DomainRepository domainRepo;

    public ModuleServiceImpl(ModuleRepository moduleRepo, DomainRepository domainRepo) {
        this.moduleRepo = moduleRepo;
        this.domainRepo = domainRepo;
    }

    @Override
    public List<ModuleDTO> getByDomain(UUID domainId) {

        // 1. Check domain exists
        Domain d = domainRepo.findById(domainId)
                .orElseThrow(() -> new IllegalArgumentException("Domain not found"));

        // 2. Get modules (MAY BE EMPTY)
        List<ModuleEntity> modules = moduleRepo.findByDomainOrderByOrderIndexAsc(d);

        // 3. Return empty list safely
        if (modules == null || modules.isEmpty()) {
            return List.of();  // ← prevents 500 crash
        }

        return modules.stream()
                .map(m -> new ModuleDTO(
                        m.getId(),
                        m.getTitle(),
                        m.getDescription(),
                        m.getOrderIndex()
                ))
                .collect(Collectors.toList());
    }

    @Override
    public Optional<ModuleDTO> getOne(UUID id) {
        return moduleRepo.findById(id)
                .map(m -> new ModuleDTO(
                        m.getId(),
                        m.getTitle(),
                        m.getDescription(),
                        m.getOrderIndex()
                ));
    }
}
