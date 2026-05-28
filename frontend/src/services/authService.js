// import API from "./api";

// export const login = (data) => API.post("/auth/login", data);
// export const register = (data) => API.post("/auth/register", data);


// FILE: src/services/chatService.js
// FILE: src/services/authService.js
import api from "./api";

export const login = (data) => api.post("/auth/login", data);
export const register = (data) => api.post("/auth/register", data);