// FILE: src/main/java/com/codecollab/backend/service/ProjectService.java
// REPLACE existing - adds deleteProject
package com.codecollab.backend.service;

import com.codecollab.backend.model.Project;
import com.codecollab.backend.model.ProjectMember;
import com.codecollab.backend.repository.ProjectMemberRepository;
import com.codecollab.backend.repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private ProjectMemberService memberService;

    @Autowired
    private ProjectMemberRepository projectMemberRepository;

    public Project createProject(String name, String description, String ownerEmail) {
        Project project = new Project();
        project.setName(name);
        project.setDescription(description);
        project.setOwnerEmail(ownerEmail);
        return projectRepository.save(project);
    }

    public void checkEditPermission(Long projectId, String email) {
        memberService.checkEditPermission(projectId, email);
    }

    // DELETE project (owner only)
    public void deleteProject(Long projectId, String email) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));
        if (!project.getOwnerEmail().equalsIgnoreCase(email)) {
            throw new RuntimeException("Only OWNER can delete this project");
        }
        projectRepository.deleteById(projectId);
    }

    // Get all projects for a user (owned + member)
    public List<Project> getUserProjects(String email) {
        List<Project> ownedProjects = projectRepository.findByOwnerEmail(email);

        List<ProjectMember> memberships = memberService.getMembershipsByUser(email);
        List<Long> memberProjectIds = memberships.stream()
                .map(ProjectMember::getProjectId)
                .toList();
        List<Project> memberProjects = projectRepository.findAllById(memberProjectIds);

        ownedProjects.addAll(memberProjects);
        return ownedProjects;
    }

    public Project getProjectForUser(Long projectId, String email) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        if (project.getOwnerEmail().equals(email)) return project;

        boolean isMember = projectMemberRepository
                .findByProjectIdAndUserEmail(projectId, email).size() > 0;
        if (!isMember) throw new RuntimeException("Access denied");

        return project;
    }
}