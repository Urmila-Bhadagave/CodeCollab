// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "../styles/Dashboard.css";
// import "../styles/ProjectCard.css";
// import { FaHome, FaFolder, FaUsers, FaComments, FaCog } from "react-icons/fa";
// import CreateProjectModal from "../components/CreateProjectModal";
// import ProjectCard from "../components/ProjectCard";
// import { FaBell } from "react-icons/fa";
// import logo from "../assets/logo.png";
// import { getProjects } from "../services/projectService";

// export default function Dashboard() {
//   const [projects, setProjects] = useState([]);
//   const [showModal, setShowModal] = useState(false);

//   const navigate = useNavigate();

//   // ✅ CLEAN FIX (no ESLint warning)
//   useEffect(() => {
//     const fetchProjects = async () => {
//       try {
//         const data = await getProjects();
//         setProjects(data);
//       } catch (err) {
//         console.log(err);
//       }
//     };

//     fetchProjects();
//   }, []);

//   return (
//     <div className="dashboard-wrapper">
//       <div className="dashboard-card">

//         {/* 🔥 SIDEBAR */}
//         <div className="sidebar">
//           <div className="logo-box">
//             <img src={logo} alt="logo" />
//           </div>

//           <ul className="menu">

//   <li className="active">
//     <FaHome className="icon" />
//     Dashboard
//   </li>

//   <li>
//     <FaFolder className="icon" />
//     Projects
//   </li>

//   <li>
//     <FaUsers className="icon" />
//     Team
//   </li>

//   <li>
//     <FaComments className="icon" />
//     Messages
//   </li>

//   <li>
//     <FaCog className="icon" />
//     Settings
//   </li>

// </ul>
//         </div>

//         {/* 🔥 MAIN */}
//         <div className="main">

//           {/* TOPBAR */}
//           <div className="topbar">

//   <h2>Welcome back 👋</h2>

//   <div className="top-right">

//     {/* SEARCH */}
//     <input
//       className="search"
//       placeholder="Search..."
//     />

//     {/* NOTIFICATION */}
//     <FaBell className="bell" />

//     {/* PROFILE */}
//     <div className="profile">U</div>

//     {/* NEW PROJECT BUTTON */}
//     <button
//       className="create-btn"
//       onClick={() => setShowModal(true)}
//     >
//       + New Project
//     </button>

//   </div>

// </div>

//           {/* PROJECTS */}
//           <div className="projects">
//             {projects.length === 0 ? (
//               <p>No projects found</p>
//             ) : (
//               projects.map((p) => (
//                 <ProjectCard
//                   key={p.id}
//                   project={p}
//                   onClick={() => navigate(`/project/${p.id}`)}
//                 />
//               ))
//             )}
//           </div>

//         </div>

       

//       </div>

//       {/* ✅ MODAL */}
//       {showModal && (
//         <CreateProjectModal
//           onClose={() => setShowModal(false)}
//           onCreated={() => {
//             setShowModal(false);

//             // refresh projects
//             (async () => {
//               const data = await getProjects();
//               setProjects(data);
//             })();
//           }}
//         />
//       )}
//     </div>
//   );
// }


// FILE: src/pages/Dashboard.jsx
// FILE: src/pages/Dashboard.jsx
// Replace your existing Dashboard.jsx with this file

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CreateProjectModal from "../components/CreateProjectModal";
import ProjectCard from "../components/ProjectCard";
import { getProjects } from "../services/projectService";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [activeNav, setActiveNav] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const userEmail = localStorage.getItem("email") || "User";
  const userName = userEmail.split("@")[0];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    navigate("/");
  };

  const fetchProjects = async () => {
    try {
      const data = await getProjects();
      setProjects(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(
    (p) =>
      p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const navItems = [
    { id: "dashboard", icon: "⊞", label: "Dashboard" },
    { id: "projects", icon: "📁", label: "Projects" },
    //{ id: "team", icon: "👥", label: "Team" },
    //{ id: "messages", icon: "💬", label: "Messages" },
    //{ id: "settings", icon: "⚙", label: "Settings" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }

        .db-root {
          display: flex;
          height: 100vh;
          width: 100vw;
          font-family: 'DM Sans', sans-serif;
          background: #f0f4f8;
          overflow: hidden;
        }

        /* ── SIDEBAR ── */
        .db-sidebar {
          width: 240px;
          flex-shrink: 0;
          background: #fff;
          display: flex;
          flex-direction: column;
          border-right: 1px solid #eef0f4;
          padding: 0;
          height: 100vh;
          overflow-y: auto;
        }

        .db-sidebar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 24px 22px 20px;
          border-bottom: 1px solid #f0f2f6;
        }
        .db-logo-icon {
          width: 34px; height: 34px;
          background: linear-gradient(135deg, #7ec8d8, #5ab5c8);
          border-radius: 9px;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Sora', sans-serif;
          font-weight: 700;
          font-size: 16px;
          color: #fff;
          box-shadow: 0 3px 10px rgba(90,181,200,0.35);
        }
        .db-logo-text {
          font-family: 'Sora', sans-serif;
          font-size: 15px;
          font-weight: 700;
          color: #1a1a2e;
          letter-spacing: -0.2px;
        }

        .db-nav {
          flex: 1;
          padding: 16px 12px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .db-nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.15s;
          border: none;
          background: transparent;
          width: 100%;
          text-align: left;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: #8892a0;
        }
        .db-nav-item:hover {
          background: #f5f7fa;
          color: #1a1a2e;
        }
        .db-nav-item.active {
          background: linear-gradient(135deg, rgba(126,200,216,0.12), rgba(90,181,200,0.08));
          color: #4aa8bc;
          font-weight: 600;
        }
        .db-nav-item.active .db-nav-icon {
          background: linear-gradient(135deg, #7ec8d8, #5ab5c8);
          color: #fff;
          box-shadow: 0 2px 8px rgba(90,181,200,0.35);
        }
        .db-nav-icon {
          width: 30px; height: 30px;
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          font-size: 14px;
          background: #f0f2f6;
          flex-shrink: 0;
          transition: all 0.15s;
        }

        .db-sidebar-footer {
          padding: 16px 12px;
          border-top: 1px solid #f0f2f6;
        }
        .db-user-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 10px;
          background: #f8fafc;
          margin-bottom: 8px;
        }
        .db-user-avatar {
          width: 32px; height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, #7ec8d8, #5ab5c8);
          display: flex; align-items: center; justify-content: center;
          font-size: 13px;
          font-weight: 700;
          color: #fff;
          flex-shrink: 0;
          font-family: 'Sora', sans-serif;
        }
        .db-user-info { flex: 1; min-width: 0; }
        .db-user-name {
          font-size: 13px;
          font-weight: 600;
          color: #1a1a2e;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .db-user-role {
          font-size: 11px;
          color: #aaa;
        }

        .db-logout-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 10px;
          cursor: pointer;
          border: none;
          background: transparent;
          width: 100%;
          text-align: left;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: #e05a5a;
          transition: all 0.15s;
        }
        .db-logout-btn:hover {
          background: #fff0f0;
        }

        /* ── MAIN ── */
        .db-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        /* TOPBAR */
        .db-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 32px;
          background: #fff;
          border-bottom: 1px solid #eef0f4;
          flex-shrink: 0;
        }
        .db-topbar-left h2 {
          font-family: 'Sora', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: #1a1a2e;
        }
        .db-topbar-left p {
          font-size: 13px;
          color: #aab0bc;
          margin-top: 2px;
        }
        .db-topbar-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .db-search {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #f5f7fa;
          border: 1.5px solid transparent;
          border-radius: 10px;
          padding: 9px 14px;
          transition: all 0.2s;
        }
        .db-search:focus-within {
          border-color: #7ec8d8;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(126,200,216,0.1);
        }
        .db-search input {
          border: none; background: transparent;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          color: #1a1a2e;
          outline: none;
          width: 180px;
        }
        .db-search input::placeholder { color: #bcc2cc; }
        .db-search-icon { font-size: 14px; color: #bcc2cc; }

        .db-create-btn {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 10px 18px;
          background: linear-gradient(135deg, #7ec8d8, #5ab5c8);
          color: #fff;
          border: none;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 600;
          font-family: 'Sora', sans-serif;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 3px 12px rgba(90,181,200,0.35);
          white-space: nowrap;
        }
        .db-create-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 5px 16px rgba(90,181,200,0.45);
        }

        /* CONTENT AREA */
        .db-content {
          flex: 1;
          overflow-y: auto;
          padding: 28px 32px;
        }

        /* STATS ROW */
        .db-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-bottom: 28px;
        }
        .db-stat-card {
          background: #fff;
          border-radius: 14px;
          padding: 20px 22px;
          border: 1px solid #eef0f4;
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .db-stat-icon {
          width: 44px; height: 44px;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 20px;
          flex-shrink: 0;
        }
        .db-stat-icon.teal { background: rgba(126,200,216,0.12); }
        .db-stat-icon.purple { background: rgba(160,130,240,0.1); }
        .db-stat-icon.green { background: rgba(100,200,150,0.1); }
        .db-stat-info {}
        .db-stat-value {
          font-family: 'Sora', sans-serif;
          font-size: 22px;
          font-weight: 700;
          color: #1a1a2e;
        }
        .db-stat-label {
          font-size: 12px;
          color: #aab0bc;
          margin-top: 2px;
        }

        /* SECTION HEADER */
        .db-section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        .db-section-title {
          font-family: 'Sora', sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: #1a1a2e;
        }
        .db-project-count {
          font-size: 12px;
          color: #aab;
          background: #f0f2f6;
          padding: 3px 10px;
          border-radius: 20px;
        }

        /* PROJECTS GRID */
        .db-projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 16px;
        }

        .db-empty {
          grid-column: 1/-1;
          text-align: center;
          padding: 60px 20px;
          color: #bcc2cc;
        }
        .db-empty-icon { font-size: 48px; margin-bottom: 12px; }
        .db-empty h3 {
          font-family: 'Sora', sans-serif;
          font-size: 16px;
          font-weight: 600;
          color: #ccc;
          margin-bottom: 6px;
        }
        .db-empty p { font-size: 13px; }

        /* PROJECT CARD OVERRIDES */
        .project-card {
          background: #fff !important;
          border: 1px solid #eef0f4 !important;
          border-radius: 14px !important;
          padding: 20px !important;
          cursor: pointer !important;
          transition: all 0.2s !important;
          box-shadow: none !important;
        }
        .project-card:hover {
          transform: translateY(-2px) !important;
          box-shadow: 0 8px 24px rgba(0,0,0,0.07) !important;
          border-color: #d0e8ef !important;
        }
        .project-card h3 {
          font-family: 'Sora', sans-serif !important;
          font-size: 15px !important;
          font-weight: 700 !important;
          color: #1a1a2e !important;
          margin-bottom: 6px !important;
        }
        .project-card .desc {
          font-size: 13px !important;
          color: #8892a0 !important;
          line-height: 1.5 !important;
          margin-bottom: 14px !important;
        }
        .project-card .card-footer {
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          font-size: 12px !important;
        }
        .project-card .owner {
          color: #aab !important;
        }
        .project-card .open {
          color: #5ab5c8 !important;
          font-weight: 600 !important;
        }
      `}</style>

      <div className="db-root">
        {/* SIDEBAR */}
        <div className="db-sidebar">
          <div className="db-sidebar-logo">
            <div className="db-logo-icon">C</div>
            <span className="db-logo-text">CodeCollab</span>
          </div>

          <nav className="db-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`db-nav-item ${activeNav === item.id ? "active" : ""}`}
                onClick={() => {
                  setActiveNav(item.id);
                  if (item.id === "dashboard") navigate("/dashboard");
                  // Add other routes here as you build them
                }}
              >
                <span className="db-nav-icon">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="db-sidebar-footer">
            <div className="db-user-card">
              <div className="db-user-avatar">{userName[0]?.toUpperCase()}</div>
              <div className="db-user-info">
                <div className="db-user-name">{userName}</div>
                <div className="db-user-role">Developer</div>
              </div>
            </div>
            <button className="db-logout-btn" onClick={handleLogout}>
              <span>🚪</span> Sign Out
            </button>
          </div>
        </div>

        {/* MAIN */}
        <div className="db-main">
          {/* TOPBAR */}
          <div className="db-topbar">
            <div className="db-topbar-left">
              <h2>Welcome back, {userName} 👋</h2>
              <p>Here's what's happening with your projects</p>
            </div>
            <div className="db-topbar-right">
              <div className="db-search">
                <span className="db-search-icon">🔍</span>
                <input
                  placeholder="Search projects…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button className="db-create-btn" onClick={() => setShowModal(true)}>
                + New Project
              </button>
            </div>
          </div>

          {/* CONTENT */}
          <div className="db-content">
            {/* STATS */}
            <div className="db-stats">
              <div className="db-stat-card">
                <div className="db-stat-icon teal">📁</div>
                <div className="db-stat-info">
                  <div className="db-stat-value">{projects.length}</div>
                  <div className="db-stat-label">Total Projects</div>
                </div>
              </div>
              <div className="db-stat-card">
                <div className="db-stat-icon purple">👥</div>
                <div className="db-stat-info">
                  <div className="db-stat-value">—</div>
                  <div className="db-stat-label">Collaborators</div>
                </div>
              </div>
              <div className="db-stat-card">
                <div className="db-stat-icon green">✅</div>
                <div className="db-stat-info">
                  <div className="db-stat-value">—</div>
                  <div className="db-stat-label">Active Sessions</div>
                </div>
              </div>
            </div>

            {/* PROJECTS */}
            <div className="db-section-header">
              <span className="db-section-title">Your Projects</span>
              <span className="db-project-count">{filteredProjects.length} project{filteredProjects.length !== 1 ? "s" : ""}</span>
            </div>

            <div className="db-projects-grid">
              {filteredProjects.length === 0 ? (
                <div className="db-empty">
                  <div className="db-empty-icon">📭</div>
                  <h3>{searchQuery ? "No results found" : "No projects yet"}</h3>
                  <p>{searchQuery ? "Try a different search term" : "Create your first project to get started"}</p>
                </div>
              ) : (
                filteredProjects.map((p) => (
                  <ProjectCard
                    key={p.id}
                    project={p}
                    onClick={() => navigate(`/project/${p.id}`)}
                  />
                ))
              )}
            </div>
          </div>
        </div>

        {/* MODAL */}
        {showModal && (
          <CreateProjectModal
            onClose={() => setShowModal(false)}
            onCreated={() => {
              setShowModal(false);
              fetchProjects();
            }}
          />
        )}
      </div>
    </>
  );
}