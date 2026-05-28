// FILE: src/components/FileTree.jsx
export default function FileTree({ files, activeFile, onSelect, onAdd, onDelete }) {
  return (
    <div className="file-panel">
      <div className="file-panel-header">
        <h4>Files</h4>
        {onAdd && (
          <button className="icon-btn" onClick={onAdd} title="New file">
            +
          </button>
        )}
      </div>

      {files.length === 0 ? (
        <p className="no-files">No files yet</p>
      ) : (
        files.map((f) => (
          <div
            key={f.name}
            className={`file-item ${activeFile?.name === f.name ? "active" : ""}`}
          >
            <span
              className="file-name"
              onClick={() => onSelect(f)}
            >
              {langIcon(f.language)} {f.name}
            </span>
            {onDelete && (
              <button
                className="delete-file-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(f);
                }}
                title="Delete file"
              >
                ×
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

function langIcon(lang) {
  const map = {
  javascript: "🟨",
  python: "🐍",
  css: "🎨",
  java: "☕",
  html: "🌐",
  cpp: "⚙️",
  c: "🔧",
  php: "🐘",
};
  return map[lang] || "📄";
}