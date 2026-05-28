package com.codecollab.backend.controller;

import com.codecollab.backend.dto.AddMemberRequest;
import com.codecollab.backend.model.ProjectMember;
import com.codecollab.backend.service.ProjectMemberService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

import java.util.List;

@RestController
@RequestMapping("/api/members")
@CrossOrigin(origins = "*")
public class ProjectMemberController {

    @Autowired
    private ProjectMemberService service;

    // 🔥 Add member (with logged-in user)
    @PostMapping("/add")
    public Object addMember(@RequestBody AddMemberRequest request,
                            Authentication authentication) {

        String loggedInUser = authentication.getName();

        return service.addMember(
                request.getProjectId(),
                request.getEmail(),
                request.getRole(),
                loggedInUser
        );
    }

    // ✅ Get members
    @GetMapping("/project/{projectId}")
    public List<ProjectMember> getMembers(@PathVariable Long projectId) {
        return service.getMembers(projectId);
    }
}