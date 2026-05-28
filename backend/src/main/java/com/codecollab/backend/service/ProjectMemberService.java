package com.codecollab.backend.service;

import com.codecollab.backend.model.ProjectMember;
import com.codecollab.backend.model.Project;
import com.codecollab.backend.repository.ProjectMemberRepository;
import com.codecollab.backend.repository.ProjectRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectMemberService {

    @Autowired
    private ProjectMemberRepository repository;

    @Autowired
    private ProjectRepository projectRepository;

    // ✅ Add member
    public ProjectMember addMember(Long projectId, String email, String role, String loggedInUser) {

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        // 🔥 DEBUG LOGS
        System.out.println("OWNER EMAIL: " + project.getOwnerEmail());
        System.out.println("LOGGED USER: " + loggedInUser);

        // 🔥 FIXED COMPARISON
        if (loggedInUser == null ||
            !project.getOwnerEmail().equalsIgnoreCase(loggedInUser)) {

            throw new RuntimeException("Only OWNER can add members");
        }

        // 🔥 DUPLICATE CHECK
        List<ProjectMember> existing =
                repository.findByProjectIdAndUserEmail(projectId, email);

        if (!existing.isEmpty()) {
            throw new RuntimeException("User already added");
        }

        // 🔥 SAVE MEMBER
        ProjectMember member = new ProjectMember();
        member.setProjectId(projectId);
        member.setUserEmail(email);
        member.setRole(role);

        return repository.save(member);
    }

    // ✅ Get members
    public List<ProjectMember> getMembers(Long projectId) {

    List<ProjectMember> members = repository.findByProjectId(projectId);

    Project project = projectRepository.findById(projectId)
            .orElseThrow(() -> new RuntimeException("Project not found"));

    // 🔥 ADD OWNER manually
    ProjectMember owner = new ProjectMember();
    owner.setProjectId(projectId);
    owner.setUserEmail(project.getOwnerEmail());
    owner.setRole("OWNER");

    members.add(0, owner);

    return members;
}

    // ✅ Role check
    public String getUserRole(Long projectId, String email) {

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        if (project.getOwnerEmail().equalsIgnoreCase(email)) {
            return "OWNER";
        }

        List<ProjectMember> members =
                repository.findByProjectIdAndUserEmail(projectId, email);

        if (members.isEmpty()) {
            throw new RuntimeException("User not in project");
        }

        return members.get(0).getRole();
    }

    // ✅ Permission check
    public void checkEditPermission(Long projectId, String email) {

        String role = getUserRole(projectId, email);

        if (role.equals("VIEWER")) {
            throw new RuntimeException("No edit permission");
        }
    }
public List<ProjectMember> getMembershipsByUser(String email) {
    return repository.findByUserEmail(email);
}
}