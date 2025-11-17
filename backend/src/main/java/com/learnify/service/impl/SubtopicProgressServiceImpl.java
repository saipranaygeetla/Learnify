package com.learnify.service.impl;

import com.learnify.dto.SubtopicProgressDTO;
import com.learnify.model.Subtopic;
import com.learnify.model.SubtopicProgress;
import com.learnify.model.User;
import com.learnify.repository.SubtopicProgressRepository;
import com.learnify.repository.SubtopicRepository;
import com.learnify.repository.UserRepository;
import com.learnify.service.SubtopicProgressService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class SubtopicProgressServiceImpl implements SubtopicProgressService {

    private final SubtopicProgressRepository repo;
    private final UserRepository userRepo;
    private final SubtopicRepository subtopicRepo;

    public SubtopicProgressServiceImpl(SubtopicProgressRepository repo, UserRepository userRepo, SubtopicRepository subtopicRepo) {
        this.repo = repo;
        this.userRepo = userRepo;
        this.subtopicRepo = subtopicRepo;
    }

    @Override
    public boolean markCompleted(UUID userId, UUID subtopicId) {
        User u = userRepo.findById(userId).orElseThrow();
        Subtopic s = subtopicRepo.findById(subtopicId).orElseThrow();
        if (repo.existsByUserAndSubtopic(u, s)) return false;
        SubtopicProgress sp = new SubtopicProgress(u, s, "COMPLETED");
        repo.save(sp);
        return true;
    }

    @Override
    public List<SubtopicProgressDTO> getCompleted(UUID userId) {
        User u = userRepo.findById(userId).orElseThrow();
        return repo.findByUserOrderByCompletedAtDesc(u).stream()
                .map(sp -> new SubtopicProgressDTO(sp.getId(), sp.getSubtopic().getId(), sp.getStatus(), sp.getCompletedAt()))
                .collect(Collectors.toList());
    }
}
