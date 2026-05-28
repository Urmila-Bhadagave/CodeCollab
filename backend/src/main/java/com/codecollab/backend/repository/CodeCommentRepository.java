
// -----------------------------------------------------------------------
// FILE: src/main/java/com/codecollab/backend/repository/CodeCommentRepository.java
package com.codecollab.backend.repository;

import com.codecollab.backend.model.CodeComment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CodeCommentRepository extends JpaRepository<CodeComment, Long> {
    List<CodeComment> findByFileIdOrderByLineNumberAsc(Long fileId);
    List<CodeComment> findByProjectId(Long projectId);
}


