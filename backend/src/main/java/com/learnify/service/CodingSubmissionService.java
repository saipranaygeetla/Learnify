package com.learnify.service;

import com.learnify.dto.CodingSubmissionDTO;
import com.learnify.dto.CodingSubmissionRequest;

import java.util.List;
import java.util.UUID;

public interface CodingSubmissionService {

    List<CodingSubmissionDTO> getLatest();

    List<CodingSubmissionDTO> getByUser(UUID userId);

    CodingSubmissionDTO createSubmission(CodingSubmissionRequest request);
}
