// FILE: src/components/PresencePanel.jsx
import "../styles/PresencePanel.css";

export default function PresencePanel({ project, members, presence, currentUser }) {
  const allUsers = members.filter((m) => m.userEmail);

  return (
    <div className="presence-panel">
      <h4>Team</h4>

      {/* Owner */}
      {project?.ownerEmail && (
        <UserRow
          email={project.ownerEmail}
          role="OWNER"
          status={presence[project.ownerEmail] || (project.ownerEmail === currentUser ? "online" : "offline")}
          isYou={project.ownerEmail === currentUser}
        />
      )}

      {/* Other members */}
      {allUsers
        .filter((m) => m.userEmail !== project?.ownerEmail)
        .map((m) => (
          <UserRow
            key={m.id}
            email={m.userEmail}
            role={m.role}
            status={presence[m.userEmail] || "offline"}
            isYou={m.userEmail === currentUser}
          />
        ))}
    </div>
  );
}

function UserRow({ email, role, status, isYou }) {
  const initial = email?.[0]?.toUpperCase() || "?";
  return (
    <div className="presence-row">
      <div className="presence-avatar">{initial}</div>
      <div className="presence-info">
        <span className="presence-email">
          {email?.split("@")[0]} {isYou && <em>(you)</em>}
        </span>
        <span className={`presence-role ${role}`}>{role}</span>
      </div>
      <span className={`presence-dot ${status}`} title={status} />
    </div>
  );
}
