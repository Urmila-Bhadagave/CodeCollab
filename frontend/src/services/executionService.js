
// // -----------------------------------------------------------------------
// // FILE: src/services/executionService.js
// import api from "./api";

// // Run code in a Docker sandbox
// export const runCode = async (language, code) => {
//   const res = await api.post("/execute", { language, code });
//   return res.data; // { output, error }
// };


// FILE: src/services/executionService.js

import api from "./api";

// Run code with optional stdin input
export const runCode = async (language, code, stdin = "") => {
  const res = await api.post("/execute", { language, code, stdin });
  return res.data; // { output, error }
};
