package com.codecollab.backend.repository;

import com.codecollab.backend.model.ProjectMember;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProjectMemberRepository extends JpaRepository<ProjectMember, Long> {

    List<ProjectMember> findByProjectId(Long projectId);

    // 🔥 FIXED (List instead of Optional)
    List<ProjectMember> findByProjectIdAndUserEmail(Long projectId, String userEmail);
    List<ProjectMember> findByUserEmail(String email);
}