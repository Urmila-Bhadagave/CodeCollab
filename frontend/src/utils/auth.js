// export const getUserEmail = () => {
//   const token = localStorage.getItem("token");

//   if (!token) return null;

//   try {
//     const payload = JSON.parse(atob(token.split(".")[1]));
//     return payload.sub; // email stored in JWT
//   } catch  {
//     console.log("Invalid token");
//     return null;
//   }
// };

// FILE: src/utils/auth.js
// Replace your existing auth.js with this file
//
// FIX: The original auth.js was accidentally copy-pasted as socketService.js content.
// This is the correct auth utility.

export function getUserEmail() {
  // Try localStorage first (set on login)
  const email = localStorage.getItem("email");
  if (email) return email;

  // Fallback: decode from JWT token
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.sub || payload.email || null;
  } catch {
    return null;
  }
}

export function getToken() {
  return localStorage.getItem("token");
}

export function isAuthenticated() {
  const token = localStorage.getItem("token");
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    // Check expiry
    if (payload.exp && Date.now() / 1000 > payload.exp) {
      localStorage.removeItem("token");
      localStorage.removeItem("email");
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("email");
}