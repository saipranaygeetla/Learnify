package com.learnify.mapper;

import com.learnify.dto.CodingSubmissionDTO;
import com.learnify.model.CodingSubmission;

public class CodingSubmissionMapper {

    public static CodingSubmissionDTO toDTO(CodingSubmission c) {
        return new CodingSubmissionDTO(
                c.getId(),
                c.getUser().getId(),
                c.getQuestion().getId(),
                c.getLanguage(),
                c.getStdout(),
                c.getStderr(),
                c.getStatus(),
                c.getCreatedAt()
        );
    }
}
