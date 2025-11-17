package com.learnify.repository;

import com.learnify.model.Subtopic;
import com.learnify.model.Domain;
import com.learnify.model.ModuleEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface SubtopicRepository extends JpaRepository<Subtopic, UUID> {

    List<Subtopic> findByDomainOrderByOrderIndexAsc(Domain domain);

    List<Subtopic> findByModuleOrderByOrderIndexAsc(ModuleEntity module);
}
