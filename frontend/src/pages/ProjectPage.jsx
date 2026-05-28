
import { useEffect, useState, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMembers } from "../services/memberService";
import { getProjectById } from "../services/projectService";
import { getFiles, createFile, saveFile, deleteFile } from "../services/fileService";
import { runCode } from "../services/executionService";
import { getChatHistory, getComments } from "../services/chatService";
import { getUserEmail } from "../utils/auth";
import { connect, disconnect, subscribe, send } from "../services/socketService";
import AddMemberModal from "../components/AddMemberModal";
import CodeEditor from "../components/CodeEditor";
import CommentSidebar from "../components/CommentSidebar";
import { FaComments } from "react-icons/fa";      // Chat
import { MdComment } from "react-icons/md";       // Comments
import { FaUsers } from "react-icons/fa";         // Team
import { FiMessageSquare,  FiUsers, FiSave, FiPlay } from "react-icons/fi";
// ─── Inline Chat ──────────────────────────────────────────────────────────────
function InlineChat({ messages, currentUser, onSend }) {
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    onSend(text);
    setInput("");
  };

  const fmtTime = (sentAt) => {
    if (!sentAt) return "";
    try {
      let d;
      if (Array.isArray(sentAt)) {
        const [yr, mo, day, hr, mn] = sentAt;
        d = new Date(yr, mo - 1, day, hr, mn);
      } else {
        d = new Date(sentAt);
      }
      return isNaN(d) ? "" : d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch { return ""; }
  };

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%", background:"#16181d" }}>
      <div style={{ padding:"12px 14px", borderBottom:"1px solid #2a2d35", fontSize:12, fontWeight:600, color:"#7ec8d8", display:"flex", alignItems:"center", gap:6 }}>
        <FiMessageSquare size={14} /> Chat
      </div>
      <div style={{ flex:1, overflowY:"auto", padding:"12px 10px", display:"flex", flexDirection:"column", gap:8 }}>
        {!messages || messages.length === 0 ? (
          <div style={{ textAlign:"center", color:"#444", fontSize:12, marginTop:40 }}>No messages yet </div>
        ) : (
          messages.map((msg, idx) => {
            const isMe = msg.senderEmail === currentUser || msg.from === currentUser;
            const sender = (msg.senderEmail || msg.from || "?").split("@")[0];
            const content = msg.content || msg.message || "";
            return (
              <div key={msg.id ?? idx} style={{ display:"flex", flexDirection:"column", alignItems: isMe ? "flex-end" : "flex-start" }}>
                {!isMe && <span style={{ fontSize:10, color:"#666", marginBottom:2 }}>{sender}</span>}
                <div style={{
                  padding:"8px 11px",
                  borderRadius: isMe ? "12px 12px 3px 12px" : "12px 12px 12px 3px",
                  background: isMe ? "linear-gradient(135deg,#7ec8d8,#5ab5c8)" : "#23262e",
                  color: isMe ? "#fff" : "#c8cdd8",
                  fontSize:13, maxWidth:"85%", wordBreak:"break-word", lineHeight:1.4,
                }}>
                  {content}
                </div>
                {msg.sentAt && <span style={{ fontSize:10, color:"#444", marginTop:2 }}>{fmtTime(msg.sentAt)}</span>}
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>
      <div style={{ display:"flex", gap:6, padding:"10px", borderTop:"1px solid #2a2d35" }}>
        <textarea
          style={{ flex:1, resize:"none", background:"#23262e", border:"1px solid #2e3140", borderRadius:8, padding:"8px 10px", fontSize:12, color:"#c8cdd8", outline:"none", fontFamily:"inherit" }}
          placeholder="Type a message…" rows={2} value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }}}
        />
        <button
          onClick={handleSend}
          style={{ padding:"0 14px", background:"linear-gradient(135deg,#7ec8d8,#5ab5c8)", border:"none", borderRadius:8, color:"#fff", fontSize:16, fontWeight:700, cursor:"pointer" }}
        >↑</button>
      </div>
    </div>
  );
}

// ─── Inline Presence ──────────────────────────────────────────────────────────
function InlinePresence({ project, members, presence, currentUser }) {
  const allUsers = members.filter(m => m.userEmail);
  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%", background:"#16181d" }}>
      <div style={{ padding:"12px 14px", borderBottom:"1px solid #2a2d35", fontSize:12, fontWeight:600, color:"#7ec8d8", display:"flex", alignItems:"center", gap:6 }}>
        <FiUsers size={14} /> Team
      </div>
      <div style={{ flex:1, overflowY:"auto", padding:"10px" }}>
        {project?.ownerEmail && (
          <PresenceRow email={project.ownerEmail} role="OWNER"
            status={presence[project.ownerEmail] || (project.ownerEmail === currentUser ? "online" : "offline")}
            isYou={project.ownerEmail === currentUser} />
        )}
        {allUsers.filter(m => m.userEmail !== project?.ownerEmail).map(m => (
          <PresenceRow key={m.id} email={m.userEmail} role={m.role}
            status={presence[m.userEmail] || "offline"} isYou={m.userEmail === currentUser} />
        ))}
      </div>
    </div>
  );
}

function PresenceRow({ email, role, status, isYou }) {
  const initial = email?.[0]?.toUpperCase() || "?";
  const roleColor = role === "OWNER" ? "#7ec8d8" : role === "EDITOR" ? "#90cc78" : "#666";
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 6px", borderRadius:8, marginBottom:4 }}>
      <div style={{ width:32, height:32, borderRadius:"50%", background:"#23262e", border:`2px solid ${status==="online"?"#4ec87a":"#2e3140"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"#c8cdd8", flexShrink:0 }}>
        {initial}
      </div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:12, fontWeight:600, color:"#c8cdd8", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
          {email?.split("@")[0]} {isYou && <em style={{ color:"#555", fontStyle:"normal" }}>(you)</em>}
        </div>
        <div style={{ fontSize:10, color: roleColor, fontWeight:700, textTransform:"uppercase", letterSpacing:0.5 }}>{role}</div>
      </div>
      <div style={{ width:8, height:8, borderRadius:"50%", background: status==="online"?"#4ec87a":"#333", boxShadow: status==="online"?"0 0 6px #4ec87a88":"none", flexShrink:0 }} />
    </div>
  );
}

function langIcon(lang) {
  return {
    javascript:"JS",
    python:"PY",
    css:"CSS",
    java:"☕",
    html:"HTML",
    cpp:"C++",
    c:"C",
    php:"PHP"
  }[lang] || "📄";
}

// ─── Main ProjectPage ─────────────────────────────────────────────────────────
export default function ProjectPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const currentUser = getUserEmail();
  const projectId = Number(id);

  const [project, setProject]             = useState(null);
  const [members, setMembers]             = useState([]);
  const [files, setFiles]                 = useState([]);
  const [activeFile, setActiveFile]       = useState(null);
  const [showModal, setShowModal]         = useState(false);
  const [activePanel, setActivePanel]     = useState("chat");
  const [chatMessages, setChatMessages]   = useState([]);
  const [comments, setComments]           = useState([]);
  const [presence, setPresence]           = useState({});
  const [remoteCursors, setRemoteCursors] = useState({});
  const [execution, setExecution]         = useState({ output:"", error:"", running:false });
  const [wsReady, setWsReady]             = useState(false);
  const [saveStatus, setSaveStatus]       = useState("");

  const activeFileRef = useRef(activeFile);
  useEffect(() => { activeFileRef.current = activeFile; }, [activeFile]);

  const token = localStorage.getItem("token");

  // Role
  let currentUserRole = "VIEWER";
  if (project?.ownerEmail === currentUser) currentUserRole = "OWNER";
  else {
    const m = members.find(m => m.userEmail === currentUser);
    if (m) currentUserRole = m.role;
  }
  const canEdit = currentUserRole === "OWNER" || currentUserRole === "EDITOR";

  // ── Load project + files ──────────────────────────────────────────────────
  useEffect(() => {
    const load = async () => {
      try {
        const [proj, mems, fileList] = await Promise.all([
          getProjectById(id), getMembers(id), getFiles(id),
        ]);
        setProject(proj);
        setMembers(mems || []);
        if (fileList.length > 0) {
          setFiles(fileList);
          setActiveFile(fileList[0]);
        } else {
          const defaults = [
            { id: null, name: "index.js",  language: "javascript", content: "// Welcome!\nconsole.log('Hello World');" },
            { id: null, name: "style.css", language: "css",        content: "body { margin: 0; }" },
          ];
          setFiles(defaults);
          setActiveFile(defaults[0]);
        }
      } catch (err) { console.error(err); }
    };
    load();
  }, [id]);

  // ── Load chat history ─────────────────────────────────────────────────────
  useEffect(() => {
    getChatHistory(projectId)
      .then(msgs => setChatMessages(Array.isArray(msgs) ? msgs : []))
      .catch(() => setChatMessages([]));
  }, [projectId]);

  // ── Load comments when active file changes ────────────────────────────────
  useEffect(() => {
    if (activeFile?.id) {
      getComments(activeFile.id)
        .then(data => {
          console.log("[Comments] Loaded for file", activeFile.id, ":", data);
          setComments(Array.isArray(data) ? data : []);
        })
        .catch(err => {
          console.warn("[Comments] Load failed:", err);
          setComments([]);
        });
    } else {
      setComments([]);
    }
  }, [activeFile?.id]);

  // ── WebSocket ─────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!token) return;

    connect(token, () => {
      setWsReady(true);

      subscribe(`/topic/editor/${projectId}/${activeFileRef.current?.id}`, (event) => {
        if (event.from === currentUser) return;
        setActiveFile(prev => prev?.id === event.fileId ? { ...prev, content: event.code } : prev);
        setFiles(prev => prev.map(f => f.id === event.fileId ? { ...f, content: event.code } : f));
      });

      subscribe(`/topic/chat/${projectId}`, (msg) => {
        setChatMessages(prev => {
          if (msg.id && prev.some(m => m.id === msg.id)) return prev;
          return [...prev, msg];
        });
      });

      subscribe(`/topic/presence/${projectId}`, (event) => {
        setPresence(prev => ({ ...prev, [event.email]: event.status }));
      });

      subscribe(`/topic/cursors/${projectId}`, (event) => {
        if (event.email === currentUser) return;
        setRemoteCursors(prev => ({ ...prev, [event.email]: event }));
      });

      // ── FIX: Comment subscription with dedup + file filter ────────────────
      subscribe(`/topic/comments/${projectId}`, (comment) => {
        console.log("[Comment] WS received:", comment);
        setComments(prev => {
          // If comment belongs to a different file, ignore
          if (comment.fileId && activeFileRef.current?.id
              && Number(comment.fileId) !== Number(activeFileRef.current.id)) {
            return prev;
          }
          // Deduplicate by id
          if (comment.id && prev.some(c => c.id === comment.id)) return prev;
          return [...prev, comment];
        });
      });

      send(`/app/presence/${projectId}/join`, {});
    });

    return () => {
      send(`/app/presence/${projectId}/leave`, {});
      disconnect();
    };
  }, [token, projectId]);

  // ── Code change ───────────────────────────────────────────────────────────
  const handleCodeChange = useCallback((newCode) => {
    setActiveFile(prev => ({ ...prev, content: newCode }));
    setFiles(prev => prev.map(f =>
      f.name === activeFileRef.current?.name ? { ...f, content: newCode } : f
    ));
    if (wsReady && activeFileRef.current?.id) {
      send(`/app/editor/${projectId}/${activeFileRef.current.id}`, {
        code: newCode, fileId: activeFileRef.current.id,
      });
    }
  }, [wsReady, projectId]);

  // ── Save ──────────────────────────────────────────────────────────────────
  const handleSave = async () => {
    if (!activeFile?.id || !canEdit) return;
    setSaveStatus("saving");
    try {
      await saveFile(activeFile.id, activeFile.content);
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus(""), 2000);
    } catch {
      setSaveStatus("");
      alert("Save failed");
    }
  };

  // ── Create / Delete file ──────────────────────────────────────────────────
  const handleCreateFile = async () => {
    const name = prompt("File name (e.g. utils.js):");
    if (!name) return;
    const lang =
  name.endsWith(".py")   ? "python" :
  name.endsWith(".css")  ? "css" :
  name.endsWith(".java") ? "java" :
  name.endsWith(".cpp")  ? "cpp" :
  name.endsWith(".c")    ? "c" :
  name.endsWith(".php")  ? "php" :
  name.endsWith(".html") ? "html" :
  "javascript";
    try {
      const newFile = await createFile(projectId, name, lang);
      setFiles(prev => [...prev, newFile]);
      setActiveFile(newFile);
    } catch { alert("Error creating file"); }
  };

  const handleDeleteFile = async (file) => {
    if (!file.id || !window.confirm(`Delete "${file.name}"?`)) return;
    try {
      await deleteFile(file.id);
      const remaining = files.filter(f => f.name !== file.name);
      setFiles(remaining);
      setActiveFile(remaining[0] || null);
    } catch { alert("Error deleting file"); }
  };

  // ── Run code ──────────────────────────────────────────────────────────────
  const handleRunCode = async () => {
    if (!activeFile) return;
    setExecution({ output:"", error:"", running:true });
    try {
      const result = await runCode(activeFile.language, activeFile.content);
      setExecution({ output: result.output, error: result.error, running: false });
    } catch {
      setExecution({ output:"", error:"Execution service error", running: false });
    }
  };

  // ── Send chat ─────────────────────────────────────────────────────────────
  const handleSendChat = (content) => {
    if (!content.trim()) return;
    setChatMessages(prev => [...prev, {
      id: null, senderEmail: currentUser, content,
      sentAt: new Date().toISOString(), _optimistic: true,
    }]);
    if (wsReady) send(`/app/chat/${projectId}`, { content });
  };

  // ── Add comment (FIX: ensure types are correct for backend) ───────────────
  const handleAddComment = (lineNumber, text) => {
    if (!activeFile?.id) {
      alert("Please select a file first.");
      return;
    }
    if (!text?.trim()) {
      alert("Comment cannot be empty.");
      return;
    }

    const payload = {
      fileId:     Number(activeFile.id),    // Long on backend
      lineNumber: Number(lineNumber),        // int on backend
      text:       String(text).trim(),
    };

    console.log("[Comment] Sending payload:", payload, "wsReady:", wsReady);

    if (!wsReady) {
      alert("Still connecting — please wait a moment.");
      return;
    }

    send(`/app/comment/${projectId}`, payload);
  };

  const handleReload = async () => {
    const data = await getMembers(id);
    setMembers(data || []);
  };

  // ── Ctrl+S ────────────────────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") { e.preventDefault(); handleSave(); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [activeFile]);

  const panels = [
  { id: "chat",     icon: <FaComments />, label: "Chat" },
  { id: "comments", icon: <MdComment />, label: "Comments" },
  { id: "presence", icon: <FaUsers />, label: "Team" },
];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Sora:wght@400;600;700&family=DM+Sans:wght@400;500;600&display=swap');
        * { margin:0; padding:0; box-sizing:border-box; }
        .pp-root { display:flex; flex-direction:column; height:100vh; width:100vw; background:#0f1117; color:#c8cdd8; font-family:'DM Sans',sans-serif; overflow:hidden; }
        .pp-header { display:flex; align-items:center; justify-content:space-between; padding:0 20px; height:52px; background:#16181d; border-bottom:1px solid #22252e; flex-shrink:0; gap:12px; }
        .pp-header-left { display:flex; align-items:center; gap:12px; min-width:0; }
        .pp-back-btn { display:flex; align-items:center; gap:5px; padding:5px 10px; background:#23262e; border:1px solid #2e3140; border-radius:7px; color:#888; font-size:12px; cursor:pointer; font-family:'DM Sans',sans-serif; transition:all 0.15s; white-space:nowrap; flex-shrink:0; }
        .pp-back-btn:hover { color:#c8cdd8; border-color:#444; }
        .pp-logo { width:28px; height:28px; background:linear-gradient(135deg,#7ec8d8,#5ab5c8); border-radius:7px; display:flex; align-items:center; justify-content:center; font-family:'Sora',sans-serif; font-weight:700; font-size:13px; color:#fff; flex-shrink:0; }
        .pp-project-name { font-family:'Sora',sans-serif; font-size:14px; font-weight:700; color:#e8ecf0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .pp-role-badge { padding:3px 8px; border-radius:5px; font-size:10px; font-weight:700; letter-spacing:0.5px; text-transform:uppercase; flex-shrink:0; }
        .pp-role-badge.OWNER  { background:rgba(126,200,216,0.15); color:#7ec8d8; }
        .pp-role-badge.EDITOR { background:rgba(160,220,120,0.12); color:#90cc78; }
        .pp-role-badge.VIEWER { background:rgba(180,180,180,0.1);  color:#888; }
        .pp-ws-dot { width:7px; height:7px; border-radius:50%; flex-shrink:0; }
        .pp-ws-dot.live { background:#4ec87a; box-shadow:0 0 6px #4ec87a88; }
        .pp-ws-dot.connecting { background:#f0aa40; }
        .pp-header-right { display:flex; align-items:center; gap:8px; flex-shrink:0; }
        .pp-btn { display:flex; align-items:center; gap:5px; padding:6px 13px; border-radius:7px; font-size:12px; font-weight:600; cursor:pointer; font-family:'DM Sans',sans-serif; border:none; transition:all 0.15s; white-space:nowrap; }
        .pp-btn-save { background:#23262e; border:1px solid #2e3140; color:#7ec8d8; }
        .pp-btn-save:hover { background:rgba(126,200,216,0.1); }
        .pp-btn-save.saving { color:#f0aa40; }
        .pp-btn-save.saved  { color:#4ec87a; }
        .pp-btn-run { background:linear-gradient(135deg,#4ec87a,#3ab868); color:#fff; box-shadow:0 2px 10px rgba(78,200,122,0.3); }
        .pp-btn-run:hover:not(:disabled) { box-shadow:0 4px 14px rgba(78,200,122,0.45); transform:translateY(-1px); }
        .pp-btn-run:disabled { opacity:0.6; cursor:not-allowed; }
        .pp-btn-member { background:rgba(126,200,216,0.1); border:1px solid rgba(126,200,216,0.25); color:#7ec8d8; }
        .pp-btn-member:hover { background:rgba(126,200,216,0.18); }
        .pp-body { display:flex; flex:1; overflow:hidden; }
        .pp-filetree { width:200px; flex-shrink:0; background:#13151a; border-right:1px solid #22252e; display:flex; flex-direction:column; overflow:hidden; }
        .pp-filetree-header { display:flex; align-items:center; justify-content:space-between; padding:10px 12px; border-bottom:1px solid #1e2128; font-size:10px; font-weight:700; letter-spacing:1px; text-transform:uppercase; color:#555; }
        .pp-filetree-add { background:none; border:none; color:#555; cursor:pointer; font-size:18px; line-height:1; width:22px; height:22px; display:flex; align-items:center; justify-content:center; border-radius:4px; transition:all 0.15s; }
        .pp-filetree-add:hover { background:#23262e; color:#7ec8d8; }
        .pp-filetree-list { flex:1; overflow-y:auto; padding:6px 0; }
        .pp-file-item { display:flex; align-items:center; justify-content:space-between; padding:7px 12px; cursor:pointer; font-size:12px; color:#666; transition:all 0.12s; font-family:'JetBrains Mono',monospace; }
        .pp-file-item:hover { background:#1c1f26; color:#aaa; }
        .pp-file-item.active { background:#1e2433; color:#7ec8d8; border-left:2px solid #7ec8d8; }
        .pp-file-name { flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .pp-file-del { background:none; border:none; color:#444; cursor:pointer; font-size:14px; opacity:0; transition:opacity 0.15s; padding:0 2px; }
        .pp-file-item:hover .pp-file-del { opacity:1; }
        .pp-file-del:hover { color:#e05a5a !important; }
        .pp-editor-col { flex:1; display:flex; flex-direction:column; overflow:hidden; background:#1e1e2e; }
        .pp-editor-tabs { display:flex; align-items:center; background:#16181d; border-bottom:1px solid #22252e; padding:0 12px; height:36px; gap:2px; overflow-x:auto; }
        .pp-editor-tab { display:flex; align-items:center; gap:6px; padding:6px 12px; font-size:11px; font-family:'JetBrains Mono',monospace; color:#c8cdd8; background:#1e1e2e; border-radius:5px 5px 0 0; white-space:nowrap; }
        .pp-monaco-wrap { flex:1; overflow:hidden; }
        .pp-no-file { display:flex; align-items:center; justify-content:center; height:100%; color:#333; font-size:14px; }
        .pp-console { background:#0d0f14; border-top:1px solid #22252e; max-height:200px; overflow:hidden; display:flex; flex-direction:column; }
        .pp-console-header { display:flex; align-items:center; gap:8px; padding:6px 14px; border-bottom:1px solid #1a1c22; font-size:10px; font-weight:700; letter-spacing:1px; text-transform:uppercase; color:#555; }
        .pp-console-running { color:#f0aa40; animation:pulse 1s infinite; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        .pp-console-pre { flex:1; overflow-y:auto; padding:10px 14px; font-family:'JetBrains Mono',monospace; font-size:12px; line-height:1.6; white-space:pre-wrap; word-break:break-all; }
        .pp-console-pre.output { color:#c8cdd8; }
        .pp-console-pre.error  { color:#e06c75; }
        .pp-side { width:280px; flex-shrink:0; background:#16181d; border-left:1px solid #22252e; display:flex; flex-direction:column; overflow:hidden; }
        .pp-panel-tabs { display:flex; border-bottom:1px solid #22252e; }
        .pp-panel-tab { flex:1; padding:10px 6px; background:none; border:none; color:#555; font-size:11px; font-weight:600; cursor:pointer; font-family:'DM Sans',sans-serif; transition:all 0.15s; display:flex; align-items:center; justify-content:center; gap:4px; border-bottom:2px solid transparent; }
        .pp-panel-tab:hover { color:#888; }
        .pp-panel-tab.active { color:#7ec8d8; border-bottom-color:#7ec8d8; }
        .pp-panel-content { flex:1; overflow:hidden; display:flex; flex-direction:column; }
        ::-webkit-scrollbar { width:5px; height:5px; }
        ::-webkit-scrollbar-track { background:transparent; }
        ::-webkit-scrollbar-thumb { background:#2e3140; border-radius:3px; }
      `}</style>

      <div className="pp-root">
        {/* HEADER */}
        <div className="pp-header">
          <div className="pp-header-left">
            <button className="pp-back-btn" onClick={() => navigate("/dashboard")}>← Back</button>
            <div className="pp-logo">C</div>
            <span className="pp-project-name">{project?.name || `Project #${id}`}</span>
            <span className={`pp-role-badge ${currentUserRole}`}>{currentUserRole}</span>
            <div className={`pp-ws-dot ${wsReady ? "live" : "connecting"}`} title={wsReady ? "Live" : "Connecting…"} />
          </div>
          <div className="pp-header-right">
            {canEdit && (
              <button className={`pp-btn pp-btn-save ${saveStatus}`} onClick={handleSave}>
  {saveStatus === "saving"
    ? "⟳ Saving…"
    : saveStatus === "saved"
    ? "✓ Saved"
    : <><FiSave size={14} /> Save</>}
</button>
            )}
            <button className="pp-btn pp-btn-run" onClick={handleRunCode} disabled={execution.running}>
  {execution.running
    ? "⟳ Running…"
    : <><FiPlay size={14} /> Run</>}
</button>
            {currentUserRole !== "VIEWER" && (
              <button className="pp-btn pp-btn-member" onClick={() => setShowModal(true)}>+ Member</button>
            )}
          </div>
        </div>

        {/* BODY */}
        <div className="pp-body">
          {/* FILE TREE */}
          <div className="pp-filetree">
            <div className="pp-filetree-header">
              <span>Explorer</span>
              {canEdit && <button className="pp-filetree-add" onClick={handleCreateFile} title="New file">+</button>}
            </div>
            <div className="pp-filetree-list">
              {files.length === 0
                ? <div style={{ padding:"20px 12px", fontSize:11, color:"#444", textAlign:"center" }}>No files yet</div>
                : files.map(f => (
                  <div key={f.name} className={`pp-file-item ${activeFile?.name === f.name ? "active" : ""}`} onClick={() => setActiveFile(f)}>
                    <span className="pp-file-name">{langIcon(f.language)} {f.name}</span>
                    {canEdit && f.id && (
                      <button className="pp-file-del" onClick={e => { e.stopPropagation(); handleDeleteFile(f); }}>×</button>
                    )}
                  </div>
                ))
              }
            </div>
          </div>

          {/* EDITOR + CONSOLE */}
          <div className="pp-editor-col">
            {activeFile && (
              <div className="pp-editor-tabs">
                <div className="pp-editor-tab">{langIcon(activeFile.language)} {activeFile.name}</div>
              </div>
            )}
            <div className="pp-monaco-wrap">
              {activeFile ? (
                <CodeEditor
                  code={activeFile.content} setCode={handleCodeChange}
                  language={activeFile.language} readOnly={!canEdit}
                  remoteCursors={remoteCursors}
                  onCursorChange={(line, col) => {
                    if (wsReady) send(`/app/cursor/${projectId}`, { fileId: activeFile?.id, line, col });
                  }}
                />
              ) : (
                <div className="pp-no-file">Select a file to start editing</div>
              )}
            </div>
            {(execution.running || execution.output || execution.error) && (
              <div className="pp-console">
                <div className="pp-console-header">
                  <span>Console</span>
                  {execution.running && <span className="pp-console-running">● running</span>}
                  {!execution.running && execution.error && <span style={{ color:"#e06c75" }}>● error</span>}
                  {!execution.running && execution.output && !execution.error && <span style={{ color:"#4ec87a" }}>● done</span>}
                </div>
                <pre className={`pp-console-pre ${execution.error ? "error" : "output"}`}>
                  {execution.running ? "Executing…" : execution.error || execution.output || "(no output)"}
                </pre>
              </div>
            )}
          </div>

          {/* SIDE PANEL */}
          <div className="pp-side">
            <div className="pp-panel-tabs">
              {panels.map(p => (
                <button key={p.id} className={`pp-panel-tab ${activePanel === p.id ? "active" : ""}`} onClick={() => setActivePanel(p.id)}>
                  {p.icon} {p.label}
                </button>
              ))}
            </div>
            <div className="pp-panel-content">
              {activePanel === "chat" && (
                <InlineChat messages={chatMessages} currentUser={currentUser} onSend={handleSendChat} />
              )}
              {activePanel === "comments" && (
                <CommentSidebar
                  comments={comments}
                  onAdd={handleAddComment}
                  canEdit={canEdit}
                />
              )}
              {activePanel === "presence" && (
                <InlinePresence project={project} members={members} presence={presence} currentUser={currentUser} />
              )}
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <AddMemberModal projectId={id} onClose={() => setShowModal(false)} onAdded={handleReload} />
      )}
    </>
  );
}