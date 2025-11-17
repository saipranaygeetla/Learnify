package com.learnify.service.impl;

import com.learnify.dto.DomainDTO;
import com.learnify.dto.DomainRequest;
import com.learnify.model.Domain;
import com.learnify.repository.DomainRepository;
import com.learnify.service.DomainService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class DomainServiceImpl implements DomainService {

    private final DomainRepository repo;

    public DomainServiceImpl(DomainRepository repo) { this.repo = repo; }

    @Override
    public List<DomainDTO> getAll() {
        return repo.findAll().stream()
                .map(d -> new DomainDTO(d.getId(), d.getName(), d.getDescription(), d.getImageUrl()))
                .collect(Collectors.toList());
    }

    @Override
    public Optional<DomainDTO> getById(UUID id) {
        return repo.findById(id).map(d -> new DomainDTO(d.getId(), d.getName(), d.getDescription(), d.getImageUrl()));
    }

    @Override
    public DomainDTO create(DomainRequest req) {
        Domain d = new Domain(req.getName(), req.getDescription(), req.getImageUrl());
        Domain saved = repo.save(d);
        return new DomainDTO(saved.getId(), saved.getName(), saved.getDescription(), saved.getImageUrl());
    }

    @Override
    public void delete(UUID id) {
        repo.deleteById(id);
    }
}
