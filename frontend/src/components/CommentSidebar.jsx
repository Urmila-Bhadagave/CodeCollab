

// // -----------------------------------------------------------------------
// // FILE: src/components/CommentSidebar.jsx
// // (Keep in same file for delivery convenience — split into its own file in production)
// import { useState } from "react";

// export function CommentSidebar({ comments, onAdd, canEdit }) {
//   const [lineNum, setLineNum] = useState("");
//   const [text, setText] = useState("");

//   const handleAdd = () => {
//     const line = parseInt(lineNum);
//     if (!line || !text.trim()) return;
//     onAdd(line, text.trim());
//     setLineNum("");
//     setText("");
//   };

//   return (
//     <div className="comment-sidebar">
//       <h4>Inline Comments</h4>

//       {comments.length === 0 ? (
//         <p className="no-comments">No comments yet.</p>
//       ) : (
//         comments.map((c, i) => (
//           <div key={c.id || i} className="comment-item">
//             <div className="comment-meta">
//               <span className="comment-line">Line {c.lineNumber}</span>
//               <span className="comment-author">{c.authorEmail?.split("@")[0]}</span>
//             </div>
//             <p className="comment-text">{c.text}</p>
//           </div>
//         ))
//       )}

//       {canEdit && (
//         <div className="comment-add">
//           <input
//             type="number"
//             placeholder="Line #"
//             value={lineNum}
//             onChange={(e) => setLineNum(e.target.value)}
//             className="comment-line-input"
//           />
//           <textarea
//             placeholder="Add a comment…"
//             value={text}
//             onChange={(e) => setText(e.target.value)}
//             className="comment-text-input"
//             rows={3}
//           />
//           <button className="comment-add-btn" onClick={handleAdd}>
//             Add Comment
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default CommentSidebar;

// FILE: src/components/CommentSidebar.jsx
// FILE: src/components/CommentSidebar.jsx
// Full replacement — fixes comment not showing

import { useState } from "react";

export function CommentSidebar({ comments, onAdd, canEdit }) {
  const [lineNum, setLineNum] = useState("");
  const [text, setText] = useState("");

  const handleAdd = () => {
    const line = parseInt(lineNum);
    if (!line || line < 1) { alert("Enter a valid line number"); return; }
    if (!text.trim())       { alert("Enter a comment");           return; }
    onAdd(line, text.trim());
    setLineNum("");
    setText("");
  };

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%", background:"#16181d", fontFamily:"'DM Sans','Segoe UI',sans-serif" }}>

      {/* Header */}
      <div style={{ padding:"12px 14px", borderBottom:"1px solid #2a2d35", fontSize:12, fontWeight:600, color:"#7ec8d8", letterSpacing:1, textTransform:"uppercase" }}>
        📝 Inline Comments
      </div>

      {/* Comment list */}
      <div style={{ flex:1, overflowY:"auto", padding:"10px" }}>
        {!comments || comments.length === 0 ? (
          <div style={{ color:"#444", fontSize:12, textAlign:"center", marginTop:32, lineHeight:1.6 }}>
            No comments yet.<br />
            <span style={{ color:"#333" }}>Add one below ↓</span>
          </div>
        ) : (
          [...comments]
            .sort((a, b) => (a.lineNumber ?? 0) - (b.lineNumber ?? 0))
            .map((c, i) => (
              <div key={c.id ?? i} style={{
                background:"#1c1f26",
                border:"1px solid #2a2d35",
                borderLeft:"3px solid #7ec8d8",
                borderRadius:8,
                padding:"10px 12px",
                marginBottom:8,
              }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                  <span style={{ fontSize:11, fontWeight:700, color:"#7ec8d8", fontFamily:"'JetBrains Mono',monospace" }}>
                    Line {c.lineNumber ?? c.line_number ?? "?"}
                  </span>
                  <span style={{ fontSize:10, color:"#555" }}>
                    {(c.authorEmail || c.author_email || c.author || "").split("@")[0]}
                  </span>
                </div>
                <p style={{ fontSize:12, color:"#aab", lineHeight:1.6, wordBreak:"break-word" }}>
                  {c.text || c.content || c.comment || ""}
                </p>
              </div>
            ))
        )}
      </div>

      {/* Add comment form — only for editors/owners */}
      {canEdit && (
        <div style={{ padding:"10px", borderTop:"1px solid #22252e", display:"flex", flexDirection:"column", gap:7 }}>
          <div style={{ display:"flex", gap:6, alignItems:"center" }}>
            <span style={{ fontSize:11, color:"#555", whiteSpace:"nowrap" }}>Line #</span>
            <input
              type="number"
              min="1"
              placeholder="e.g. 5"
              value={lineNum}
              onChange={e => setLineNum(e.target.value)}
              style={{
                flex:1,
                background:"#23262e",
                border:"1px solid #2e3140",
                borderRadius:7,
                padding:"7px 10px",
                fontSize:12,
                color:"#c8cdd8",
                outline:"none",
                fontFamily:"'JetBrains Mono',monospace",
              }}
            />
          </div>
          <textarea
            placeholder="Write your comment…"
            value={text}
            onChange={e => setText(e.target.value)}
            rows={3}
            onKeyDown={e => { if (e.key === "Enter" && e.ctrlKey) handleAdd(); }}
            style={{
              resize:"none",
              background:"#23262e",
              border:"1px solid #2e3140",
              borderRadius:7,
              padding:"8px 10px",
              fontSize:12,
              color:"#c8cdd8",
              outline:"none",
              fontFamily:"'DM Sans','Segoe UI',sans-serif",
              lineHeight:1.5,
            }}
          />
          <button
            onClick={handleAdd}
            style={{
              padding:"9px",
              background:"linear-gradient(135deg,#7ec8d8,#5ab5c8)",
              border:"none",
              borderRadius:7,
              color:"#fff",
              fontSize:12,
              fontWeight:700,
              cursor:"pointer",
              fontFamily:"'DM Sans',sans-serif",
              letterSpacing:0.3,
            }}
          >
            Add Comment  (Ctrl+Enter)
          </button>
        </div>
      )}
    </div>
  );
}

export default CommentSidebar;