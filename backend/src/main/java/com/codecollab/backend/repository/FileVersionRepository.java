// FILE: src/main/java/com/codecollab/backend/repository/FileVersionRepository.java
package com.codecollab.backend.repository;

import com.codecollab.backend.model.FileVersion;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FileVersionRepository extends JpaRepository<FileVersion, Long> {
    List<FileVersion> findByFileIdOrderBySavedAtDesc(Long fileId);
}