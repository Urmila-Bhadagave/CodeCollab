// FILE: src/main/java/com/codecollab/backend/controller/ProjectController.java
// REPLACE existing - adds GET /projects and DELETE endpoints
package com.codecollab.backend.controller;

import com.codecollab.backend.dto.ProjectRequest;
import com.codecollab.backend.model.Project;
import com.codecollab.backend.service.ProjectService;
import com.codecollab.backend.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "*")
public class ProjectController {

    @Autowired
    private ProjectService projectService;

    @Autowired
    private JwtUtil jwtUtil;

    private String emailFromHeader(String authHeader) {
        return jwtUtil.extractEmail(authHeader.substring(7));
    }

    // GET ALL PROJECTS (owned + member)
    @GetMapping
    public List<Project> getProjects(@RequestHeader("Authorization") String authHeader) {
        return projectService.getUserProjects(emailFromHeader(authHeader));
    }

    // GET SINGLE PROJECT
    @GetMapping("/{id}")
    public Project getProjectById(
            @PathVariable Long id,
            @RequestHeader("Authorization") String authHeader) {
        return projectService.getProjectForUser(id, emailFromHeader(authHeader));
    }

    // CREATE PROJECT
    @PostMapping("/create")
    public Project createProject(
            @RequestHeader("Authorization") String authHeader,
            @RequestBody ProjectRequest request) {
        return projectService.createProject(
                request.getName(), request.getDescription(), emailFromHeader(authHeader));
    }

    // DELETE PROJECT (owner only)
    @DeleteMapping("/{id}")
    public String deleteProject(
            @PathVariable Long id,
            @RequestHeader("Authorization") String authHeader) {
        projectService.deleteProject(id, emailFromHeader(authHeader));
        return "Project deleted";
    }

    // EDIT PROJECT (EDITOR or OWNER)
    @PutMapping("/{projectId}")
    public String editProject(
            @PathVariable Long projectId,
            @RequestHeader("Authorization") String authHeader,
            @RequestBody ProjectRequest request) {
        String email = emailFromHeader(authHeader);
        projectService.checkEditPermission(projectId, email);
        return "Project updated";
    }
}