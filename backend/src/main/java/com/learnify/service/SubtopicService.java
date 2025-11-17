package com.learnify.service;

import com.learnify.dto.SubtopicDTO;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface SubtopicService {
    List<SubtopicDTO> getByDomain(UUID domainId);
    List<SubtopicDTO> getByModule(UUID moduleId);
    Optional<SubtopicDTO> getOne(UUID id);
}
