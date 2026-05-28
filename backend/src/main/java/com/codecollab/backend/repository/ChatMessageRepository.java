// FILE: src/main/java/com/codecollab/backend/repository/ChatMessageRepository.java
package com.codecollab.backend.repository;

import com.codecollab.backend.model.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {
    List<ChatMessage> findTop50ByProjectIdOrderBySentAtAsc(Long projectId);
}

