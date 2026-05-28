
// // -----------------------------------------------------------------------
// // FILE: src/components/ExecutionConsole.jsx
// export function ExecutionConsole({ output, error, running }) {
//   if (!running && !output && !error) return null;

//   return (
//     <div className="exec-console">
//       <div className="exec-header">
//         <span>Console</span>
//         {running && <span className="exec-running">● running…</span>}
//       </div>
//       <pre className="exec-output">
//         {running
//           ? "Executing code…"
//           : error
//           ? `❌ Error:\n${error}`
//           : `✅ Output:\n${output || "(no output)"}`}
//       </pre>
//     </div>
//   );
// }

// export default ExecutionConsole;

// FILE: src/components/ExecutionConsole.jsx
export default function ExecutionConsole({ output, error, running }) {
  if (running && !output && !error) {
    return (
      <div className="exec-console">
        <div className="exec-header">
          <span>⚡ Console</span>
          <span className="exec-running">● running...</span>
        </div>
        <pre className="exec-output">Executing your code...</pre>
      </div>
    );
  }

  return (
    <div className="exec-console">
      <div className="exec-header">
        <span>📟 Console</span>
      </div>
      <pre className="exec-output">
        {error ? `❌ Error:\n${error}` : output ? `✅ Output:\n${output}` : "💡 Run your code to see output here"}
      </pre>
    </div>
  );
}