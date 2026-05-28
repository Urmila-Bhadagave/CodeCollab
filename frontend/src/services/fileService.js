// FILE: src/services/fileService.js
import api from "./api";

// Get all files for a project
export const getFiles = async (projectId) => {
  const res = await api.get(`/files/project/${projectId}`);
  return res.data;
};

// Create a new file
export const createFile = async (projectId, name, language = "javascript") => {
  const res = await api.post("/files/create", { projectId, name, language });
  return res.data;
};

// Save file content (auto-versions)
export const saveFile = async (fileId, content) => {
  const res = await api.put(`/files/${fileId}/save`, { content });
  return res.data;
};

// Get version history for a file
export const getVersions = async (fileId) => {
  const res = await api.get(`/files/${fileId}/versions`);
  return res.data;
};

// Delete a file
export const deleteFile = async (fileId) => {
  const res = await api.delete(`/files/${fileId}`);
  return res.data;
};

