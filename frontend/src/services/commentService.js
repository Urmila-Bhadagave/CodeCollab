// FILE: src/services/commentService.js
import api from "./api";

export const getComments = async (fileId) => {
  const res = await api.get(`/comments/file/${fileId}`);
  return res.data;
};

export const addComment = async (projectId, fileId, lineNumber, text) => {
  const res = await api.post("/comments/add", { 
    projectId, 
    fileId, 
    lineNumber, 
    text 
  });
  return res.data;
};