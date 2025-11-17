package com.learnify.service;

import com.learnify.dto.PracticeQuestionDTO;

import java.util.List;
import java.util.UUID;

public interface PracticeQuestionService {
    List<PracticeQuestionDTO> getBySubtopic(UUID subtopicId);
}
