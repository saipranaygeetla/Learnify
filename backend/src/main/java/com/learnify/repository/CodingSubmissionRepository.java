package com.learnify.repository;

import com.learnify.model.CodingSubmission;
import com.learnify.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface CodingSubmissionRepository extends JpaRepository<CodingSubmission, UUID> {

    List<CodingSubmission> findTop100ByOrderByCreatedAtDesc();

    List<CodingSubmission> findByUserOrderByCreatedAtDesc(User user);
}
