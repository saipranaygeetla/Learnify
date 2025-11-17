package com.learnify.repository;

import com.learnify.model.ModuleEntity;
import com.learnify.model.Domain;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ModuleRepository extends JpaRepository<ModuleEntity, UUID> {

    List<ModuleEntity> findByDomainOrderByOrderIndexAsc(Domain domain);
}
