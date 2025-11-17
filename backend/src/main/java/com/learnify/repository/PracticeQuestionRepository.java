package com.learnify.repository;

import com.learnify.model.PracticeQuestion;
import com.learnify.model.Subtopic;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface PracticeQuestionRepository extends JpaRepository<PracticeQuestion, UUID> {

    List<PracticeQuestion> findBySubtopicOrderByIdAsc(Subtopic subtopic);
}
