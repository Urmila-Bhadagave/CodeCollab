import api from "./api";

// 🔥 Add member
export const addMember = async (projectId, email, role) => {
  const res = await api.post("/members/add", {
    projectId,
    email,
    role,
  });
  return res.data;
};

// 🔥 Get members
export const getMembers = async (projectId) => {
  const res = await api.get(`/members/project/${projectId}`);
  return res.data;
};