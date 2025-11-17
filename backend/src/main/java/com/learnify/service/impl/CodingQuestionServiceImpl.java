package com.learnify.service.impl;

import com.learnify.model.CodingQuestion;
import com.learnify.model.Subtopic;
import com.learnify.repository.CodingQuestionRepository;
import com.learnify.repository.SubtopicRepository;
import com.learnify.service.CodingQuestionService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class CodingQuestionServiceImpl implements CodingQuestionService {

    private final CodingQuestionRepository repo;
    private final SubtopicRepository subtopicRepo;

    public CodingQuestionServiceImpl(CodingQuestionRepository repo, SubtopicRepository subtopicRepo) {
        this.repo = repo;
        this.subtopicRepo = subtopicRepo;
    }

    @Override
    public List<CodingQuestion> getBySubtopic(UUID subtopicId) {
        Subtopic s = subtopicRepo.findById(subtopicId).orElseThrow();
        return repo.findBySubtopicOrderByTitleAsc(s);
    }
}
