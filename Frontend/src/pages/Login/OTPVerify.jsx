import React, { useState } from "react";
import "./Login.css";
import { ArrowRight, ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function OtpVerify() {
  const [enteredOtp, setEnteredOtp] = useState(["", "", "", ""]);
  const [otpError, setOtpError] = useState("");
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const email = localStorage.getItem("reset_email") || "your email";
  const generatedOtp = localStorage.getItem("reset_otp") || "";

  const showToast = (message, status) => {
    setToast({ message, status });
    setTimeout(() => setToast(null), 4000);
  };

  const handleOtpChange = (v, i) => {
    if (!/^\d*$/.test(v)) return;
    if (v.length > 1) {
      const digits = v.slice(0, 4).split("");
      while (digits.length < 4) digits.push("");
      setEnteredOtp(digits);
      return;
    }
    const n = [...enteredOtp];
    n[i] = v;
    setEnteredOtp(n);
    if (v && i < 3) document.getElementById(`otp-${i + 1}`)?.focus();
  };

  const handleVerify = () => {
    const entered = enteredOtp.join("");
    if (entered.length < 4) { setOtpError("Enter the 4-digit code."); return; }
    if (entered !== generatedOtp) {
      setOtpError("Incorrect OTP. Try again.");
      showToast("Wrong OTP — check the notification above.", "error");
      return;
    }
    setOtpError("");
    showToast("OTP verified! Set your new password.", "success");
    setTimeout(() => navigate("/new-password"), 1500);
  };

  const handleResend = () => {
    const code = String(Math.floor(1000 + Math.random() * 9000));
    localStorage.setItem("reset_otp", code);
    showToast(`New OTP sent! Your code is: ${code}`, "info");
    setEnteredOtp(["", "", "", ""]);
    setOtpError("");
  };

  return (
    <div className="root">
      <div className="bg-layer">
        <div className="auth-container login-bg" />
      </div>

      {toast && (
        <div className={`toast toast--${toast.status}`}>
          <span className="toast-icon">
            {toast.status === "success" ? "✓" : toast.status === "info" ? "✉" : "✕"}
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
          <button className="back" onClick={() => navigate("/forgot")}>
            <ChevronLeft /> Back
          </button>
          <div className="step-badge">Verification</div>
          <h1 className="heading">Enter the <span className="hl">OTP code</span></h1>
          <p className="subtext">Sent to <strong>{email}</strong></p>

          <div className="otp-row">
            {enteredOtp.map((v, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                className={`otp-box ${otpError ? "otp-box--err" : ""} ${v ? "otp-box--filled" : ""}`}
                value={v}
                maxLength="1"
                inputMode="numeric"
                onChange={(e) => handleOtpChange(e.target.value, i)}
                onKeyDown={(e) => {
                  if (e.key === "Backspace" && !v && i > 0)
                    document.getElementById(`otp-${i - 1}`)?.focus();
                  if (e.key === "Enter") handleVerify();
                }}
                onPaste={(e) => {
                  e.preventDefault();
                  const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
                  if (!pasted) return;
                  const arr = pasted.split("");
                  while (arr.length < 4) arr.push("");
                  setEnteredOtp(arr);
                }}
              />
            ))}
          </div>

          {otpError && <p className="err-msg" style={{ textAlign: "center" }}>{otpError}</p>}

          <button className="btn-primary" onClick={handleVerify}>
            Verify OTP <ArrowRight />
          </button>
          <button className="ghost" onClick={handleResend}>↺ Resend code</button>
        </div>
      </div>
    </div>
  );
}