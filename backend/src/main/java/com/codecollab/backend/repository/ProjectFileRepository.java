package com.codecollab.backend.repository;
// FILE: src/main/java/com/codecollab/backend/repository/ProjectFileRepository.java

import com.codecollab.backend.model.ProjectFile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProjectFileRepository extends JpaRepository<ProjectFile, Long> {
    List<ProjectFile> findByProjectId(Long projectId);
    void deleteByProjectId(Long projectId);
}

