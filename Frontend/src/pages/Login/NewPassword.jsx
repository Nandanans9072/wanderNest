import React, { useState } from "react";
import "./Login.css";
import { Eye, EyeOff, Lock, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function NewPassword() {
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [passError, setPassError] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const showToast = (message, status) => {
    setToast({ message, status });
    setTimeout(() => setToast(null), 4000);
  };

  const handleChangePassword = () => {
    if (!newPass || !confirmPass) { setPassError("Both fields are required."); return; }
    if (newPass.length < 6)       { setPassError("Min. 6 characters."); return; }
    if (newPass !== confirmPass)  { setPassError("Passwords don't match."); return; }

    setPassError("");
    // save the new password so Login page picks it up
    localStorage.setItem("app_password", newPass);
    // clean up reset keys
    localStorage.removeItem("reset_email");
    localStorage.removeItem("reset_otp");

    showToast("Password updated! Log in with your new password.", "success");
    setTimeout(() => navigate("/login"), 1800);
  };

  return (
    <div className="root">
      <div className="bg-layer">
        <div className="auth-container login-bg" />
      </div>

      {toast && (
        <div className={`toast toast--${toast.status}`}>
          <span className="toast-icon">
            {toast.status === "success" ? "✓" : "✕"}
          </span>
          <span className="toast-msg">{toast.message}</span>
          <button className="toast-close" onClick={() => setToast(null)}>×</button>
        </div>
      )}

      <div className="card-wrap">
        <div className="card-logo">
          <span className="logo-mark">◈</span>
          <span className="logo-name">Serene</span>
        </div>

        <div className="card">
          <div className="step-badge">Almost done</div>
          <h1 className="heading">Set a new <span className="hl">password</span></h1>
          <p className="subtext">Make it strong and memorable.</p>

          <div className="field">
            <div className="inp-wrap">
              <Lock className="inp-ico" size={15} />
              <input
                className="inp"
                type={showNew ? "text" : "password"}
                placeholder="Min. 6 characters"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleChangePassword()}
              />
              <button className="eye" onClick={() => setShowNew((p) => !p)}>
                {showNew ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <PasswordStrength password={newPass} />

          <div className="field">
            <div className="inp-wrap">
              <Lock className="inp-ico" size={15} />
              <input
                className="inp"
                type={showConfirm ? "text" : "password"}
                placeholder="Re-enter password"
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleChangePassword()}
              />
              <button className="eye" onClick={() => setShowConfirm((p) => !p)}>
                {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {passError && <p className="err-msg">{passError}</p>}

          <button className="btn-primary" onClick={handleChangePassword}>
            Update Password <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}

function PasswordStrength({ password }) {
  if (!password) return null;
  const score =
    (password.length >= 6  ? 1 : 0) +
    (password.length >= 10 ? 1 : 0) +
    (/[A-Z]/.test(password) ? 1 : 0) +
    (/[0-9]/.test(password) ? 1 : 0) +
    (/[^A-Za-z0-9]/.test(password) ? 1 : 0);
  const labels = ["", "Weak", "Fair", "Good", "Strong", "Very strong"];
  const colors = ["", "#f87171", "#fb923c", "#facc15", "#4ade80", "#86efac"];
  return (
    <div className="strength">
      <div className="s-bars">
        {[1, 2, 3, 4, 5].map((n) => (
          <div key={n} className="s-seg"
            style={{ background: n <= score ? colors[score] : "rgba(255,255,255,0.08)" }} />
        ))}
      </div>
      <span className="s-lbl" style={{ color: colors[score] || "#aaa" }}>
        {labels[score] || "Weak"}
      </span>
    </div>
  );
}