package com.codecollab.backend.service;

import com.codecollab.backend.model.FileVersion;
import com.codecollab.backend.model.ProjectFile;
import com.codecollab.backend.repository.FileVersionRepository;
import com.codecollab.backend.repository.ProjectFileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FileService {

    @Autowired
    private ProjectFileRepository fileRepo;

    @Autowired
    private FileVersionRepository versionRepo;

    public List<ProjectFile> getFiles(Long projectId) {
        return fileRepo.findByProjectId(projectId);
    }

    public ProjectFile createFile(Long projectId, String name, String language, String userEmail) {
        ProjectFile file = new ProjectFile();
        file.setProjectId(projectId);
        file.setName(name);
        file.setPath("/" + name);
        file.setLanguage(language);
        file.setContent("// " + name);
        file.setLastEditedBy(userEmail);
        return fileRepo.save(file);
    }

    public ProjectFile saveContent(Long fileId, String content, String userEmail) {
        ProjectFile file = fileRepo.findById(fileId)
                .orElseThrow(() -> new RuntimeException("File not found"));

        // Snapshot old content as a version
        FileVersion version = new FileVersion();
        version.setFileId(fileId);
        version.setContent(file.getContent());
        version.setSavedBy(userEmail);
        versionRepo.save(version);

        file.setContent(content);
        file.setLastEditedBy(userEmail);
        return fileRepo.save(file);
    }

    public List<FileVersion> getVersions(Long fileId) {
        return versionRepo.findByFileIdOrderBySavedAtDesc(fileId);
    }

    public void deleteFile(Long fileId) {
        fileRepo.deleteById(fileId);
    }
}