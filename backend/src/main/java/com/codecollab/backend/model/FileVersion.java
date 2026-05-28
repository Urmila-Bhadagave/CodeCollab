// FILE: src/main/java/com/codecollab/backend/model/FileVersion.java
// -----------------------------------------------------------------------
// (Create this as a separate file in production)
package com.codecollab.backend.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "file_versions")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class FileVersion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long fileId;
    private String savedBy;

    @Column(columnDefinition = "TEXT")
    private String content;

    private LocalDateTime savedAt;

    @PrePersist
    public void setTimestamp() {
        this.savedAt = LocalDateTime.now();
    }
}
