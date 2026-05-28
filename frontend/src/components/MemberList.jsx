import "../styles/MemberList.css";

export default function MemberList({ members }) {
  return (
    <div className="member-box">

      <h3>Team Members</h3>

      {members.length === 0 ? (
        <p>No members yet</p>
      ) : (
        members.map((m) => (
          <div key={m.id} className="member-item">
            <span>{m.userEmail}</span>

            <span className={`role ${m.role}`}>
              {m.role}
            </span>
          </div>
        ))
      )}

    </div>
  );
}