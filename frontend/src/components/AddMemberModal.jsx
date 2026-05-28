// import { useState } from "react";
// import { addMember } from "../services/memberService";

// export default function AddMemberModal({ projectId, onClose, onAdded }) {
//   const [email, setEmail] = useState("");

//   const handleAdd = async () => {
//     if (!email) {
//       alert("Enter email");
//       return;
//     }

//     try {
//       // ✅ CORRECT CALL
//       await addMember(projectId, email, "EDITOR");

//       alert("Member added");

//       onAdded(); // refresh list
//       onClose(); // close modal

//     } catch (error) {
//       console.log(error);
//       alert("Error adding member");
//     }
//   };

//   return (
//     <div className="modal-overlay">

//       <div className="modal">

//         <h2>Add Member</h2>

//         <input
//           placeholder="Enter email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <button onClick={handleAdd}>Add</button>
//         <button onClick={onClose}>Cancel</button>

//       </div>

//     </div>
//   );
// }

// FILE: src/components/AddMemberModal.jsx
import { useState } from "react";
import { addMember } from "../services/memberService";
import "../styles/AddMemberModal.css";

export default function AddMemberModal({ projectId, onClose, onAdded }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("EDITOR");
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    // FIX: was checking if email EXISTS then alert - wrong logic
    if (!email) {
      alert("Please enter email");
      return;
    }
    
    setLoading(true);
    try {
      await addMember(projectId, email, role);
      onAdded();
      onClose();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Error adding member");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Add Team Member</h2>
        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="EDITOR">Editor (can edit code)</option>
          <option value="VIEWER">Viewer (read only)</option>
        </select>
        <div className="modal-actions">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="create-btn" onClick={handleAdd} disabled={loading}>
            {loading ? "Adding..." : "Add Member"}
          </button>
        </div>
      </div>
    </div>
  );
}