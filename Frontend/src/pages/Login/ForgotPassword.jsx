import React, { useState } from "react";
import "./Login.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Mail, ArrowRight, ChevronLeft } from "lucide-react";
import { useNavigate,useLocation } from "react-router-dom";

export default function Forgot() {
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();
  const {state} = useLocation();

  const showToast = (message, status) => {
    setToast({ message, status });
    setTimeout(() => setToast(null), 4000);
  };

  const Schema = Yup.object({
    email: Yup.string().email("Enter a valid email").required("Email is required"),
  });

  const formik = useFormik({
    initialValues: { email: state?.email || "" },
    validationSchema: Schema,
    onSubmit: (values) => {
      const code = String(Math.floor(1000 + Math.random() * 9000));
      // store email + otp so OtpVerify page can read them
      localStorage.setItem("reset_email", values.email);
      localStorage.setItem("reset_otp", code);
      showToast(`OTP sent! Your code is: ${code}`, "info");
      setTimeout(() => navigate("/otp-verify"), 1500);
    },
  });

  return (
    <div className="root">
      <div className="bg-layer">
        <div className="auth-container login-bg" />
      </div>

      {toast && (
        <div className={`toast toast--${toast.status}`}>
          <span className="toast-icon">
            {toast.status === "info" ? "✉" : "✕"}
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
          <button className="back" onClick={() => navigate("/login")}>
            <ChevronLeft /> Back
          </button>
          <div className="step-badge">Reset password</div>
          <h1 className="heading">Forgot your <span className="hl">password?</span></h1>
          <p className="subtext">We'll send a one-time code to your email.</p>

          <div className="field">
            <div className="inp-wrap">
              <Mail className="inp-ico" size={15} />
              <input
                className={`inp ${formik.touched.email && formik.errors.email ? "inp--err" : ""}`}
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                onKeyDown={(e) => e.key === "Enter" && formik.handleSubmit()}
              />
            </div>
            {formik.touched.email && formik.errors.email && (
              <span className="err-msg">{formik.errors.email}</span>
            )}
          </div>

          <button className="btn-primary" onClick={formik.handleSubmit}>
            Send OTP <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}