export default function ProjectCard({ project, onClick }) {
  return (
    <div className="project-card" onClick={onClick}>
      
      <div className="card-top">
        <h3>{project.name}</h3>
      </div>

      <p className="desc">{project.description}</p>

      <div className="card-footer">
        <span className="owner">{project.ownerEmail}</span>
        <span className="open">Open →</span>
      </div>

    </div>
  );
}