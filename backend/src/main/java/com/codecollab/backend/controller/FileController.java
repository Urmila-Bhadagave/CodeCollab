// FILE: src/main/java/com/codecollab/backend/controller/FileController.java
package com.codecollab.backend.controller;

import com.codecollab.backend.model.ProjectFile;
import com.codecollab.backend.model.FileVersion;
import com.codecollab.backend.service.FileService;
import com.codecollab.backend.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/files")
@CrossOrigin(origins = "*")
public class FileController {

    @Autowired
    private FileService fileService;

    @Autowired
    private JwtUtil jwtUtil;

    private String email(String header) {
        return jwtUtil.extractEmail(header.substring(7));
    }

    // GET all files for a project
    @GetMapping("/project/{projectId}")
    public List<ProjectFile> getFiles(@PathVariable Long projectId) {
        return fileService.getFiles(projectId);
    }

    // CREATE a file
    @PostMapping("/create")
    public ProjectFile createFile(
            @RequestHeader("Authorization") String auth,
            @RequestBody Map<String, Object> body) {
        Long projectId = Long.valueOf(body.get("projectId").toString());
        String name = (String) body.get("name");
        String language = (String) body.getOrDefault("language", "javascript");
        return fileService.createFile(projectId, name, language, email(auth));
    }

    // SAVE file content (triggers version snapshot)
    @PutMapping("/{fileId}/save")
    public ProjectFile saveFile(
            @PathVariable Long fileId,
            @RequestHeader("Authorization") String auth,
            @RequestBody Map<String, String> body) {
        return fileService.saveContent(fileId, body.get("content"), email(auth));
    }

    // GET version history
    @GetMapping("/{fileId}/versions")
    public List<FileVersion> getVersions(@PathVariable Long fileId) {
        return fileService.getVersions(fileId);
    }

    // DELETE a file
    @DeleteMapping("/{fileId}")
    public String deleteFile(@PathVariable Long fileId) {
        fileService.deleteFile(fileId);
        return "File deleted";
    }
}