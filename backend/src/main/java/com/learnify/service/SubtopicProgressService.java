package com.learnify.service;

import com.learnify.dto.SubtopicProgressDTO;

import java.util.List;
import java.util.UUID;

public interface SubtopicProgressService {
    boolean markCompleted(UUID userId, UUID subtopicId);
    List<SubtopicProgressDTO> getCompleted(UUID userId);
}
