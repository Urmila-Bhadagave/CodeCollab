// import { useState } from "react";
// import "../styles/CreateProjectModal.css";
// import { createProject } from "../services/projectService";

// export default function CreateProjectModal({ onClose, onCreated }) {
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");

//   const handleCreate = async () => {
//     if (!name || !description) {
//       alert("Fill all fields");
//       return;
//     }

//     try {
//       await createProject({ name, description });
//       alert("Project created");

//       onCreated(); // refresh dashboard
//       onClose();   // close modal
//     } catch (err) {
//       console.log(err);
//       alert("Error creating project");
//     }
//   };

//   return (
//     <div className="modal-overlay">
//       <div className="modal">
//         <h2>Create Project</h2>

//         <input
//           type="text"
//           placeholder="Project Name"
//           onChange={(e) => setName(e.target.value)}
//         />

//         <textarea
//           placeholder="Project Description"
//           onChange={(e) => setDescription(e.target.value)}
//         />

//         <div className="modal-actions">
//           <button className="cancel-btn" onClick={onClose}>
//             Cancel
//           </button>

//           <button className="create-btn" onClick={handleCreate}>
//             Create
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// FILE: src/components/CreateProjectModal.jsx
import { useState } from "react";
import { createProject } from "../services/projectService";
import "../styles/CreateProjectModal.css";
export default function CreateProjectModal({ onClose, onCreated }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!name.trim() || !description.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      await createProject({ name: name.trim(), description: description.trim() });
      onCreated();
      onClose();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error creating project");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>✨ Create New Project</h2>
        <input
          type="text"
          placeholder="Project Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          placeholder="Project Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
        />
        <div className="modal-actions">
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button className="create-btn" onClick={handleCreate} disabled={loading}>
            {loading ? "Creating..." : "Create Project"}
          </button>
        </div>
      </div>
    </div>
  );
}