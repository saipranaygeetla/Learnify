package com.learnify.service;

import com.learnify.model.CodingQuestion;

import java.util.List;
import java.util.UUID;

public interface CodingQuestionService {
    List<CodingQuestion> getBySubtopic(UUID subtopicId);
}
