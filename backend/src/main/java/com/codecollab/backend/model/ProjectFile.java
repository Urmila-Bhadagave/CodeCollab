// FILE: src/main/java/com/codecollab/backend/model/ProjectFile.java
package com.codecollab.backend.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "project_files")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProjectFile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long projectId;

    private String name;       // e.g. "index.js"
    private String path;       // e.g. "/src/index.js"
    private String language;   // e.g. "javascript"

    @Column(columnDefinition = "TEXT")
    private String content;

    private String lastEditedBy;  // email of last editor
    private LocalDateTime updatedAt;

    @PrePersist
    @PreUpdate
    public void setTimestamp() {
        this.updatedAt = LocalDateTime.now();
    }
}


