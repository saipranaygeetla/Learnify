package com.learnify.repository;

import com.learnify.model.SubtopicProgress;
import com.learnify.model.User;
import com.learnify.model.Subtopic;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface SubtopicProgressRepository extends JpaRepository<SubtopicProgress, UUID> {

    boolean existsByUserAndSubtopic(User user, Subtopic subtopic);

    List<SubtopicProgress> findByUserOrderByCompletedAtDesc(User user);
}
