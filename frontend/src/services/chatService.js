// FILE: src/services/chatService.js
// Replace your existing chatService.js with this file
//
// FIXES:
// 1. getChatHistory now unwraps any response shape (array, {data:[]}, {messages:[]})
// 2. Added console logging so you can debug in DevTools easily
// 3. getComments also robust

import api from "./api";

export const getChatHistory = async (projectId) => {
  try {
    const res = await api.get(`/chat/${projectId}/history`);
    const raw = res.data;

    // Backend might return: [] directly, or { messages: [] }, or { data: [] }
    if (Array.isArray(raw)) return raw;
    if (Array.isArray(raw?.messages)) return raw.messages;
    if (Array.isArray(raw?.data)) return raw.data;

    console.warn("Unexpected chat history shape:", raw);
    return [];
  } catch (err) {
    console.error("getChatHistory error:", err?.response?.status, err?.message);
    return [];   // never throw — just return empty so UI still renders
  }
};

export const getComments = async (fileId) => {
  try {
    const res = await api.get(`/comments/file/${fileId}`);
    const raw = res.data;
    if (Array.isArray(raw)) return raw;
    if (Array.isArray(raw?.data)) return raw.data;
    return [];
  } catch (err) {
    console.error("getComments error:", err?.response?.status, err?.message);
    return [];
  }
};