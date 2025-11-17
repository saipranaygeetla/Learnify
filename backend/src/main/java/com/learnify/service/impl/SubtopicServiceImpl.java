package com.learnify.service.impl;

import com.learnify.dto.SubtopicDTO;
import com.learnify.model.Domain;
import com.learnify.model.ModuleEntity;
import com.learnify.model.Subtopic;
import com.learnify.repository.DomainRepository;
import com.learnify.repository.ModuleRepository;
import com.learnify.repository.SubtopicRepository;
import com.learnify.service.SubtopicService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class SubtopicServiceImpl implements SubtopicService {

    private final SubtopicRepository repo;
    private final DomainRepository domainRepo;
    private final ModuleRepository moduleRepo;

    public SubtopicServiceImpl(SubtopicRepository repo, DomainRepository domainRepo, ModuleRepository moduleRepo) {
        this.repo = repo;
        this.domainRepo = domainRepo;
        this.moduleRepo = moduleRepo;
    }

    @Override
    public List<SubtopicDTO> getByDomain(UUID domainId) {
        Domain d = domainRepo.findById(domainId).orElseThrow();
        return repo.findByDomainOrderByOrderIndexAsc(d).stream()
                .map(s -> new SubtopicDTO(s.getId(), s.getTitle(), s.getContent(), s.getVideoUrl(), s.getOrderIndex()))
                .collect(Collectors.toList());
    }

    @Override
    public List<SubtopicDTO> getByModule(UUID moduleId) {
        ModuleEntity m = moduleRepo.findById(moduleId).orElseThrow();
        return repo.findByModuleOrderByOrderIndexAsc(m).stream()
                .map(s -> new SubtopicDTO(s.getId(), s.getTitle(), s.getContent(), s.getVideoUrl(), s.getOrderIndex()))
                .collect(Collectors.toList());
    }

    @Override
    public Optional<SubtopicDTO> getOne(UUID id) {
        return repo.findById(id).map(s -> new SubtopicDTO(s.getId(), s.getTitle(), s.getContent(), s.getVideoUrl(), s.getOrderIndex()));
    }
}
