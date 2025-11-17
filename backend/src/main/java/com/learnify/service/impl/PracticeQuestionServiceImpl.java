package com.learnify.service.impl;

import com.learnify.dto.PracticeQuestionDTO;
import com.learnify.model.Subtopic;
import com.learnify.repository.PracticeQuestionRepository;
import com.learnify.repository.SubtopicRepository;
import com.learnify.service.PracticeQuestionService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class PracticeQuestionServiceImpl implements PracticeQuestionService {

    private final PracticeQuestionRepository repo;
    private final SubtopicRepository subtopicRepo;

    public PracticeQuestionServiceImpl(PracticeQuestionRepository repo, SubtopicRepository subtopicRepo) {
        this.repo = repo;
        this.subtopicRepo = subtopicRepo;
    }

    @Override
    public List<PracticeQuestionDTO> getBySubtopic(UUID subtopicId) {
        Subtopic s = subtopicRepo.findById(subtopicId).orElseThrow();
        return repo.findBySubtopicOrderByIdAsc(s).stream()
                .map(q -> new PracticeQuestionDTO(q.getId(), q.getQuestion(), q.getOptionA(), q.getOptionB(), q.getOptionC(), q.getOptionD()))
                .collect(Collectors.toList());
    }
}
