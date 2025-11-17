package com.learnify.service.impl;

import com.learnify.dto.CodingSubmissionDTO;
import com.learnify.dto.CodingSubmissionRequest;
import com.learnify.mapper.CodingSubmissionMapper;
import com.learnify.model.CodingSubmission;
import com.learnify.model.CodingQuestion;
import com.learnify.model.User;
import com.learnify.repository.CodingSubmissionRepository;
import com.learnify.repository.CodingQuestionRepository;
import com.learnify.repository.UserRepository;
import com.learnify.service.CodingSubmissionService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class CodingSubmissionServiceImpl implements CodingSubmissionService {

    private final CodingSubmissionRepository repo;
    private final UserRepository userRepo;
    private final CodingQuestionRepository questionRepo;

    public CodingSubmissionServiceImpl(
            CodingSubmissionRepository repo,
            UserRepository userRepo,
            CodingQuestionRepository questionRepo
    ) {
        this.repo = repo;
        this.userRepo = userRepo;
        this.questionRepo = questionRepo;
    }

    @Override
    public List<CodingSubmissionDTO> getLatest() {
        return repo.findTop100ByOrderByCreatedAtDesc()
                .stream()
                .map(CodingSubmissionMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<CodingSubmissionDTO> getByUser(UUID userId) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        return repo.findByUserOrderByCreatedAtDesc(user)
                .stream()
                .map(CodingSubmissionMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public CodingSubmissionDTO createSubmission(CodingSubmissionRequest req) {

        User user = userRepo.findById(UUID.fromString(req.getUserId()))
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        CodingQuestion q = questionRepo.findById(UUID.fromString(req.getQuestionId()))
                .orElseThrow(() -> new IllegalArgumentException("Question not found"));

        CodingSubmission s = new CodingSubmission();
        s.setUser(user);
        s.setQuestion(q);
        s.setLanguage(req.getLanguage());
        s.setSource(req.getSource());
        s.setStdinInput(req.getStdin());
        s.setStatus("SUBMITTED");
        s.setStdout("");
        s.setStderr("");

        CodingSubmission saved = repo.save(s);

        return CodingSubmissionMapper.toDTO(saved);
    }
}
