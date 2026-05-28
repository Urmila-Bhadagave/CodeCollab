// import { useState } from "react";
// import { login, register } from "../services/authService";
// import { useNavigate } from "react-router-dom";
// import "../styles/auth.css";
// import logo from "../assets/logo.png";
// import illustration from "../assets/auth-illustration.png";

// export default function Auth() {
//   const [isLogin, setIsLogin] = useState(true);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async () => {
//   if (!email || !password) {
//     alert("Fill all fields");
//     return;
//   }

//   try {
//     const res = isLogin
//       ? await login({ email, password })
//       : await register({ email, password });

//     if (isLogin) {
//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("email", res.data.email);
//       navigate("/dashboard");
//     } else {
//       alert("Registered successfully");
//       setIsLogin(true);
//     }
//   } catch (err) {
//     alert(err.response?.data?.message || "Error");
//   }
// };

//   return (
//     <div className="auth-container">

//       {/* 🔥 THIS IS IMPORTANT */}
//       <div className="auth-card">

//         {/* LEFT */}
//         <div className="auth-left">
//           <img src={illustration} className="auth-image" />
//           <h1>Collaborate <br /> Smarter</h1>
// <p>Build and collaborate on code in real-time with your team.</p>
//         </div>

//         {/* RIGHT */}
//         <div className="auth-right">
//   <img src={logo} className="auth-logo" />

//   <h2>{isLogin ? "Login" : "Create Account"}</h2>

//   <label>Email address</label>
//   <input type="email" onChange={(e) => setEmail(e.target.value)} />

//   <label>Password</label>
//   <input type="password" onChange={(e) => setPassword(e.target.value)} />

//   <button onClick={handleSubmit}>
//     {isLogin ? "Login" : "Create Account"}
//   </button>

//   <p className="toggle" onClick={() => setIsLogin(!isLogin)}>
//     {isLogin
//       ? "Don't have account? Register"
//       : "Already have account? Login"}
//   </p>
// </div>

//       </div>
//     </div>
//   );
// }


// FILE: src/pages/Auth.jsx
// Replace your existing Auth.jsx with this file

import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { login, register } from "../services/authService";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
const [ripples, setRipples] = useState([]);

const handleRipple = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const id = Date.now();
  setRipples(prev => [...prev, { x, y, id }]);
  setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 600);
};
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isLogin) {
        const res = await login({ email, password });
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("email", res.data.email);
        navigate("/dashboard");
      } else {
        await register({ email, password });
        setIsLogin(true);
        setError(""); 
        // show success
        setEmail("");
        setPassword("");
        setName("");
      }
    } catch (err) {
      setError(err?.response?.data?.message || (isLogin ? "Invalid credentials" : "Registration failed"));
    } finally {
      setLoading(false);
    }
  };
function TypewriterText({ text, delay = 0, color }) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    setDisplayed("");
    let i = 0;
    const timer = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(timer);
    }, 55);
    return () => clearInterval(timer);
  }, [started, text]);

  return (
    <span style={{ color: color || "inherit" }}>
      {displayed}
      {displayed.length < text.length && (
        <span style={{
          display: "inline-block",
          width: 2,
          height: "1em",
          background: color || "#000",
          marginLeft: 2,
          verticalAlign: "text-bottom",
          animation: "blink 0.7s infinite",
        }}/>
      )}
    </span>
  );
}
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=DM+Sans:wght@300;400;500&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }

        .auth-root {
          display: flex;
          height: 100vh;
          width: 100vw;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
          background: #e8eef5;
        }

        /* ── LEFT PANEL ── */
        .auth-left {
          flex: 0 0 42%;
          background: linear-gradient(145deg, #a8d8ea 0%, #b8e4d8 40%, #cde8f0 70%, #d4eef7 100%);
           background-size: 300% 300%;                    /* ADD */
  animation: gradientShift 6s ease infinite;     /* ADD */
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 40px 44px;
          position: relative;
          overflow: hidden;
        }

        .auth-left::before {
          content: '';
          position: absolute;
          top: -60px; right: -60px;
          width: 280px; height: 280px;
          border-radius: 50%;
          background: rgba(255,255,255,0.18);
        }
        .auth-left::after {
          content: '';
          position: absolute;
          bottom: -80px; left: -40px;
          width: 320px; height: 320px;
          border-radius: 50%;
          background: rgba(255,255,255,0.12);
        }

        .auth-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          z-index: 2;
        }
        .auth-logo-icon {
          width: 36px; height: 36px;
          background: rgba(255,255,255,0.9);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px;
          font-weight: 700;
          color: #4a9eb5;
          font-family: 'Sora', sans-serif;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .auth-logo-text {
          font-family: 'Sora', sans-serif;
          font-size: 20px;
          font-weight: 600;
          color: rgba(0, 0, 0, 0.95);
          letter-spacing: 0.5px;
        }

        .auth-left-content {
          z-index: 2;
        }
        .auth-left-content h1 {
          font-family: 'Sora', sans-serif;
          font-size: 28px;
          font-weight: 700;
          color:#9e0577;
          line-height: 1.3;
          margin-bottom: 14px;
          text-shadow: 0 2px 12px rgba(0,0,0,0.1);
        }
        .auth-left-content p {
          font-size: 14px;
          color: #040707;
          line-height: 1.6;
          max-width: 260px;
        }

        /* floating 3d-ish shapes */
        .shapes-container {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
        }
        .shape {
          position: absolute;
          border-radius: 50%;
          animation: float 6s ease-in-out infinite;
        }
        .shape-1 {
          width: 100px; height: 100px;
          background: linear-gradient(135deg, #fff 0%, #d0f0ff 100%);
          top: 38%; left: 55%;
          animation-delay: 0s;
          box-shadow: 0 20px 60px rgba(100,190,220,0.35), inset 0 -4px 8px rgba(0,0,0,0.06);
        }
        .shape-2 {
          width: 60px; height: 60px;
          background: linear-gradient(135deg, #fce4ec 0%, #f8bbd0 100%);
          top: 55%; left: 30%;
          border-radius: 20px;
          animation-delay: -2s;
          box-shadow: 0 12px 40px rgba(240,150,180,0.3);
        }
        .shape-3 {
          width: 80px; height: 80px;
          background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
          top: 22%; left: 68%;
          border-radius: 24px;
          animation-delay: -4s;
          box-shadow: 0 16px 48px rgba(100,200,120,0.25);
          transform: rotate(15deg);
        }
        .shape-4 {
          width: 45px; height: 45px;
          background: linear-gradient(135deg, #fff9c4 0%, #fff176 100%);
          top: 70%; left: 62%;
          border-radius: 50%;
          animation-delay: -1s;
          box-shadow: 0 8px 24px rgba(240,220,80,0.3);
        }
        .shape-5 {
          width: 110px; height: 110px;
          background: linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(200,235,255,0.5) 100%);
          top: 15%; left: 20%;
          border-radius: 40% 60% 60% 40%;
          animation-delay: -3s;
          box-shadow: 0 20px 50px rgba(120,190,230,0.2);
        }

        @keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
  25%       { transform: translateY(-14px) rotate(3deg) scale(1.02); }
  50%       { transform: translateY(-8px) rotate(-2deg) scale(0.98); }
  75%       { transform: translateY(-18px) rotate(1deg) scale(1.01); }
}
  @keyframes morphBlob {
  0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  25%       { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
  50%       { border-radius: 50% 60% 30% 60% / 30% 40% 60% 50%; }
  75%       { border-radius: 60% 40% 60% 30% / 60% 50% 40% 30%; }
}

@keyframes gradientShift {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
  @keyframes blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}
  @keyframes ripple {
  0%   { transform: scale(0); opacity: 1; }
  100% { transform: scale(8); opacity: 0; }
}
  @keyframes slideInRight {
  from { opacity: 0; transform: translateX(30px); }
  to   { opacity: 1; transform: translateX(0); }
}

@keyframes slideInLeft {
  from { opacity: 0; transform: translateX(-30px); }
  to   { opacity: 1; transform: translateX(0); }
}
        .auth-left-footer {
          z-index: 2;
          font-size: 12px;
          color: rgba(30, 28, 28, 0.6);
        }

        /* ── RIGHT PANEL ── */
        .auth-right {
          flex: 1;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px;
          position: relative;
        }

        .lang-badge {
          position: absolute;
          top: 28px; right: 32px;
          font-size: 12px;
          color: #999;
          cursor: pointer;
        }

        .auth-form-box {
          width: 100%;
          max-width: 360px;
        }

        .auth-form-box h2 {
          font-family: 'Sora', sans-serif;
          font-size: 24px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 6px;
        }
        .auth-form-box .auth-subtitle {
          font-size: 13px;
          color: #999;
          margin-bottom: 28px;
        }

        /* tab switcher */
        .auth-tabs {
          display: flex;
          background: #f4f6f9;
          border-radius: 10px;
          padding: 4px;
          margin-bottom: 28px;
        }
        .auth-tab {
          flex: 1;
          padding: 9px;
          border: none;
          background: transparent;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          color: #999;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.2s;
        }
        .auth-tab.active {
          background: #fff;
          color: #1a1a2e;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }

        /* form fields */
        .auth-field {
          margin-bottom: 16px;
        }
        .auth-field label {
          display: block;
          font-size: 12px;
          font-weight: 500;
          color: #888;
          margin-bottom: 6px;
          letter-spacing: 0.3px;
        }
        .auth-input-wrap {
          position: relative;
        }
        .auth-input {
          width: 100%;
          padding: 12px 16px;
          border: 1.5px solid #ebebeb;
          border-radius: 10px;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          color: #1a1a2e;
          background: #fafafa;
          outline: none;
          transition: all 0.2s;
        }
        .auth-input:focus {
          border-color: #7ec8d8;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(126,200,216,0.12);
        }
        .auth-input::placeholder { color: #c0c0c0; }

        .pw-toggle {
          position: absolute;
          right: 14px; top: 50%;
          transform: translateY(-50%);
          background: none; border: none;
          cursor: pointer;
          color: #bbb;
          font-size: 16px;
          line-height: 1;
          padding: 0;
        }
        .pw-toggle:hover { color: #888; }

        /* error */
        .auth-error {
          background: #fff0f0;
          border: 1px solid #ffd0d0;
          border-radius: 8px;
          padding: 10px 14px;
          font-size: 13px;
          color: #e05050;
          margin-bottom: 16px;
        }

        /* submit btn */
        .auth-submit {
          width: 100%;
          padding: 13px;
          background: linear-gradient(135deg, #7ec8d8 0%, #5ab5c8 100%);
          color: #fff;
          border: none;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          font-family: 'Sora', sans-serif;
          cursor: pointer;
          margin-top: 4px;
          transition: all 0.2s;
          box-shadow: 0 4px 16px rgba(90,181,200,0.35);
          letter-spacing: 0.3px;
        }
        .auth-submit:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(90,181,200,0.45);
        }
        .auth-submit:disabled {
          opacity: 0.7; cursor: not-allowed;
        }

        .auth-switch {
          text-align: center;
          margin-top: 20px;
          font-size: 13px;
          color: #aaa;
        }
        .auth-switch button {
          background: none; border: none;
          color: #5ab5c8;
          font-weight: 600;
          cursor: pointer;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
        }
        .auth-switch button:hover { text-decoration: underline; }

        .auth-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 20px 0;
          color: #ddd;
          font-size: 12px;
        }
        .auth-divider::before, .auth-divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #ebebeb;
        }

        /* features list on left */
        .feature-pills {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 20px;
        }
        .feature-pill {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,0.25);
          border-radius: 10px;
          padding: 10px 14px;
          backdrop-filter: blur(4px);
        }
        .feature-pill-icon {
          font-size: 30px;
          width: 30px;
          text-align: center;
        }
        .feature-pill-text {
          font-size: 13px;
          color: rgba(0, 0, 0, 0.9);
          font-weight: 500;
        }
.auth-left-content {
  z-index: 2;
  animation: slideInLeft 0.6s ease 0.2s both;   /* ADD */
}

.auth-form-box {
  width: 100%;
  max-width: 360px;
  animation: slideInRight 0.5s ease 0.1s both;  /* ADD */
}
  .auth-tab {
  /* existing styles... */
  transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);  /* UPDATE */
}

.auth-tab.active {
  background: #fff;
  color: #1a1a2e;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transform: scale(1.02);                                     /* ADD */
}
  @keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

.feature-pill:nth-child(1) { animation: fadeUp 0.5s ease 0.8s both; }
.feature-pill:nth-child(2) { animation: fadeUp 0.5s ease 1.0s both; }
.feature-pill:nth-child(3) { animation: fadeUp 0.5s ease 1.2s both; }

.feature-pill {
  /* existing styles... */
  transition: transform 0.2s ease, background 0.2s ease;  /* ADD */
}

.feature-pill:hover {
  transform: translateX(6px);
  background: rgba(255,255,255,0.4);
}
  .auth-input:focus {
  border-color: #7ec8d8;
  background: #fff;
  box-shadow: 0 0 0 3px rgba(126,200,216,0.15),
              0 0 12px rgba(126,200,216,0.2);   /* ADD glow */
  transform: translateY(-1px);                  /* ADD lift */
  transition: all 0.2s ease;
}
        @media (max-width: 700px) {
          .auth-left { display: none; }
          .auth-right { padding: 32px 24px; }
        }
      `}</style>

      <div className="auth-root">
        {/* LEFT */}
        <div className="auth-left">
          <div className="shapes-container">
            <div className="shape shape-1" />
            <div className="shape shape-2" />
            <div className="shape shape-3" />
            <div className="shape shape-4" />
            <div className="shape shape-5" />
          </div>

          <div className="auth-logo">
            <div className="auth-logo-icon">C</div>
            <span className="auth-logo-text">CodeCollab</span>
          </div>

          <div className="auth-left-content">
  <h1>
    <TypewriterText text="Code together," />
    <br />
    <TypewriterText text="ship faster." delay={800} color="#9e0577" />
  </h1>
            <p>Real-time collaborative coding with live chat, file versioning, and instant code execution.</p>
            <div className="feature-pills">
              <div className="feature-pill">
                <span className="feature-pill-icon">⚡</span>
                <span className="feature-pill-text">Live collaborative editor</span>
              </div>
              <div className="feature-pill">
                <span className="feature-pill-icon">💬</span>
                <span className="feature-pill-text">Real-time team chat</span>
              </div>
              <div className="feature-pill">
                <span className="feature-pill-icon">▶</span>
                <span className="feature-pill-text">Run code in the browser</span>
              </div>
            </div>
          </div>

          <div className="auth-left-footer">© 2026 CodeCollab</div>
        </div>

        {/* RIGHT */}
        <div className="auth-right">
          <span className="lang-badge">English (UK) ▾</span>

          <div className="auth-form-box">
            <h2>{isLogin ? "Welcome back" : "Create Account"}</h2>
            <p className="auth-subtitle">
              {isLogin ? "Sign in to your workspace" : "Start collaborating in seconds"}
            </p>

            <div className="auth-tabs">
              <button
                className={`auth-tab ${isLogin ? "active" : ""}`}
                onClick={() => { setIsLogin(true); setError(""); }}
              >
                Sign In
              </button>
              <button
                className={`auth-tab ${!isLogin ? "active" : ""}`}
                onClick={() => { setIsLogin(false); setError(""); }}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="auth-field">
                  <label>Full Name</label>
                  <input
                    className="auth-input"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              )}

              <div className="auth-field">
                <label>Email Address</label>
                <input
                  className="auth-input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="auth-field">
                <label>Password</label>
                <div className="auth-input-wrap">
                  <input
                    className="auth-input"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="pw-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "🙈" : "👁"}
                  </button>
                </div>
              </div>

              {error && <div className="auth-error">{error}</div>}

              <button
  type="submit"
  className="auth-submit"
  disabled={loading}
  onClick={handleRipple}
  style={{ position: "relative", overflow: "hidden" }}
>
  {loading ? "Please wait…" : isLogin ? "Sign In →" : "Create Account →"}
  {ripples.map(r => (
    <span key={r.id} style={{
      position: "absolute",
      left: r.x - 12, top: r.y - 12,
      width: 24, height: 24,
      borderRadius: "50%",
      background: "rgba(255,255,255,0.35)",
      animation: "ripple 0.6s ease-out forwards",
      pointerEvents: "none",
    }}/>
  ))}
</button>
            </form>

            <div className="auth-switch">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button onClick={() => { setIsLogin(!isLogin); setError(""); }}>
                {isLogin ? "Sign up" : "Log in"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}