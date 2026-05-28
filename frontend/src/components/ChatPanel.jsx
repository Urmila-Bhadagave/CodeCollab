// // FILE: src/components/ChatPanel.jsx
// import { useState, useEffect, useRef } from "react";
// import "../styles/ChatPanel.css";

// export default function ChatPanel({ messages, currentUser, onSend }) {
//   const [input, setInput] = useState("");
//   const bottomRef = useRef(null);

//   // Auto-scroll to bottom on new messages
//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const handleSend = () => {
//     if (!input.trim()) return;
//     onSend(input.trim());
//     setInput("");
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       handleSend();
//     }
//   };

//   return (
//     <div className="chat-panel">
//       <div className="chat-header">
//         <span>Project Chat</span>
//       </div>

//       <div className="chat-messages">
//         {messages.length === 0 ? (
//           <p className="chat-empty">No messages yet. Say hi! 👋</p>
//         ) : (
//           messages.map((msg, idx) => {
//             const isMe = msg.senderEmail === currentUser;
//             return (
//               <div key={msg.id || idx} className={`chat-msg ${isMe ? "me" : "other"}`}>
//                 {!isMe && (
//                   <span className="chat-sender">{msg.senderEmail?.split("@")[0]}</span>
//                 )}
//                 <div className="chat-bubble">{msg.content}</div>
//                 {msg.sentAt && (
//                   <span className="chat-time">
//                     {new Date(msg.sentAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
//                   </span>
//                 )}
//               </div>
//             );
//           })
//         )}
//         <div ref={bottomRef} />
//       </div>

//       <div className="chat-input-row">
//         <textarea
//           className="chat-input"
//           placeholder="Type a message…"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={handleKeyDown}
//           rows={2}
//         />
//         <button className="chat-send-btn" onClick={handleSend}>
//           Send
//         </button>
//       </div>
//     </div>
//   );
// }

// FILE: src/components/ChatPanel.jsx
// FILE: src/components/ChatPanel.jsx
// Replace your existing ChatPanel.jsx with this file
// FIX: messages were not rendering due to missing key fallback + sentAt parsing edge cases

import { useState, useEffect, useRef } from "react";

export default function ChatPanel({ messages, currentUser, onSend }) {
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input.trim());
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (sentAt) => {
    if (!sentAt) return "";
    try {
      // Handle both ISO string and array format from Java LocalDateTime
      let date;
      if (Array.isArray(sentAt)) {
        // Java sends LocalDateTime as [year, month, day, hour, minute, second, nano]
        const [year, month, day, hour, minute] = sentAt;
        date = new Date(year, month - 1, day, hour, minute);
      } else {
        date = new Date(sentAt);
      }
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch {
      return "";
    }
  };

  return (
    <>
      <style>{`
        .chat-panel {
          display: flex;
          flex-direction: column;
          height: 100%;
          background: #fff;
          font-family: 'DM Sans', 'Segoe UI', sans-serif;
        }
        .chat-header {
          padding: 14px 16px;
          border-bottom: 1px solid #eef0f4;
          font-weight: 600;
          font-size: 13px;
          color: #1a1a2e;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .chat-header-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #5ab5c8;
        }
        .chat-messages {
          flex: 1;
          overflow-y: auto;
          padding: 16px 12px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .chat-empty {
          text-align: center;
          color: #bcc;
          font-size: 13px;
          margin-top: 40px;
        }
        .chat-msg {
          display: flex;
          flex-direction: column;
          max-width: 85%;
        }
        .chat-msg.me {
          align-self: flex-end;
          align-items: flex-end;
        }
        .chat-msg.other {
          align-self: flex-start;
          align-items: flex-start;
        }
        .chat-sender {
          font-size: 11px;
          color: #aab;
          margin-bottom: 3px;
          font-weight: 500;
        }
        .chat-bubble {
          padding: 9px 13px;
          border-radius: 14px;
          font-size: 13px;
          line-height: 1.5;
          word-break: break-word;
        }
        .chat-msg.me .chat-bubble {
          background: linear-gradient(135deg, #7ec8d8, #5ab5c8);
          color: #fff;
          border-bottom-right-radius: 4px;
        }
        .chat-msg.other .chat-bubble {
          background: #f0f4f8;
          color: #1a1a2e;
          border-bottom-left-radius: 4px;
        }
        .chat-time {
          font-size: 10px;
          color: #ccc;
          margin-top: 3px;
        }
        .chat-input-row {
          display: flex;
          gap: 8px;
          padding: 12px;
          border-top: 1px solid #eef0f4;
        }
        .chat-input {
          flex: 1;
          resize: none;
          border: 1.5px solid #eef0f4;
          border-radius: 10px;
          padding: 10px 12px;
          font-size: 13px;
          font-family: 'DM Sans', 'Segoe UI', sans-serif;
          color: #1a1a2e;
          outline: none;
          background: #f8fafc;
          transition: all 0.2s;
        }
        .chat-input:focus {
          border-color: #7ec8d8;
          background: #fff;
        }
        .chat-input::placeholder { color: #bcc2cc; }
        .chat-send-btn {
          padding: 0 16px;
          background: linear-gradient(135deg, #7ec8d8, #5ab5c8);
          color: #fff;
          border: none;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.15s;
          white-space: nowrap;
        }
        .chat-send-btn:hover {
          box-shadow: 0 3px 10px rgba(90,181,200,0.35);
        }
      `}</style>

      <div className="chat-panel">
        <div className="chat-header">
          <div className="chat-header-dot" />
          Project Chat
        </div>
        <div className="chat-messages">
          {!messages || messages.length === 0 ? (
            <p className="chat-empty">No messages yet. Say hi! 👋</p>
          ) : (
            messages.map((msg, idx) => {
              // FIX: compare both senderEmail variants
              const isMe =
                msg.senderEmail === currentUser ||
                msg.from === currentUser;
              const senderDisplay =
                (msg.senderEmail || msg.from || "")?.split("@")[0];

              return (
                <div
                  key={msg.id ?? `msg-${idx}`}
                  className={`chat-msg ${isMe ? "me" : "other"}`}
                >
                  {!isMe && (
                    <span className="chat-sender">{senderDisplay}</span>
                  )}
                  <div className="chat-bubble">
                    {msg.content || msg.message || ""}
                  </div>
                  {msg.sentAt && (
                    <span className="chat-time">{formatTime(msg.sentAt)}</span>
                  )}
                </div>
              );
            })
          )}
          <div ref={bottomRef} />
        </div>
        <div className="chat-input-row">
          <textarea
            className="chat-input"
            placeholder="Type a message…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
          />
          <button className="chat-send-btn" onClick={handleSend}>
            Send
          </button>
        </div>
      </div>
    </>
  );
}