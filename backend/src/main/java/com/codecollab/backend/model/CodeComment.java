// FILE: src/main/java/com/codecollab/backend/model/CodeComment.java
package com.codecollab.backend.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "code_comments")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CodeComment {  // ← ADD public here

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long fileId;
    private Long projectId;
    private String authorEmail;
    private int lineNumber;

    @Column(columnDefinition = "TEXT")
    private String text;

    private LocalDateTime createdAt;

    @PrePersist
    public void setTimestamp() {
        this.createdAt = LocalDateTime.now();
    }
}