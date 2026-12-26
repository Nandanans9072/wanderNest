import React, { useState } from "react";
import "./Login.css";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { notifyLogin } from "../Dashboard/NotificationEvents";
import axios from "axios";

export default function Login() {
  /*const VALID_EMAIL = "user@example.com";
  const VALID_PASSWORD = localStorage.getItem("app_password") || "password123";*/

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const showToast = (message, status) => {
    setToast({ message, status });
    setTimeout(() => setToast(null), 4000);
  };

  const Schema = Yup.object({
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: Schema,
   /* onSubmit: (values) => {
      if (values.email === VALID_EMAIL && values.password === VALID_PASSWORD) {
        notifyLogin(values.email);
        console.log("User logged in successfully:");
        console.log(values);

        showToast("Welcome back! Login successful 👋", "success");
        setTimeout(() => navigate("/dashboard"), 1000);
      } else {
        console.log("Login failed!");
        console.log("Entered email:", values.email);
        console.log("Entered password:", values.password);
        showToast("Incorrect email or password.", "error");
      }
    },*/

    onSubmit: async (values) => {
  try {
    const response = await axios.post(
      "http://localhost:4000/login",
      {
        email: values.email,
        password: values.password,
      }
    );

    if (response.data.success) {
      notifyLogin(values.email);

      showToast("Welcome back! Login successful 👋", "success");

      // Save user information if needed
      localStorage.setItem("user", JSON.stringify(response.data.user));

      setTimeout(() => {
if (response.data.user.role === "admin") {
  navigate("/dashboard", { replace: true });
} else {
  navigate("/userdashboard", { replace: true });
}
      }, 1000);
    }

  } catch (error) {
    showToast(
      error.response?.data?.message || "Login Failed",
      "error"
    );
  }
},
  });

  return (
    <div className="login-root">
      <div className="login-bg-layer">
        <div className="login-auth-container login-bg" />
      </div>

      {toast && (
        <div className={`login-toast login-toast--${toast.status}`}>
          <span className="login-toast-icon">
            {toast.status === "success" ? "✓" : toast.status === "info" ? "✉" : "✕"}
          </span>
          <span className="login-toast-msg">{toast.message}</span>
          <button className="login-toast-close" onClick={() => setToast(null)}>×</button>
        </div>
      )}

      <div className="login-card-wrap">
        <div className="login-card-logo">
          <span className="login-logo-mark">◈</span>
          <span className="login-logo-name">WandrNest</span>
        </div>

        <div className="login-card">
          <div className="login-step-badge">Welcome back</div>
          <h1 className="login-heading">Sign in to <span className="login-hl">your account</span></h1>
          <p className="login-subtext">Enter your credentials to continue.</p>

          <div className="login-field">
            <div className="login-inp-wrap">
              <Mail className="login-inp-ico" size={15} />
              <input
                className={`login-inp ${formik.touched.email && formik.errors.email ? "login-inp--err" : ""}`}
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
              <span className="login-err-msg">{formik.errors.email}</span>
            )}
          </div>

          <div className="login-field">
            <div className="login-inp-wrap">
              <Lock className="login-inp-ico" size={15} />
              <input
                className={`login-inp ${formik.touched.password && formik.errors.password ? "login-inp--err" : ""}`}
                placeholder="Enter your password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                onKeyDown={(e) => e.key === "Enter" && formik.handleSubmit()}
              />
              <button className="login-eye" onClick={() => setShowPassword((p) => !p)}>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {formik.touched.password && formik.errors.password && (
              <span className="login-err-msg">{formik.errors.password}</span>
            )}
          </div>

          <div className="login-row-apart">
            <label className="login-chk-lbl">
              <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
              Remember me
            </label>
            <button className="login-link-btn" onClick={() => navigate("/forgot", { state: { email: formik.values.email } })}>Forgot password?</button>
          </div>

          <button type="submit" className="login-btn-primary" onClick={formik.handleSubmit}>
            Sign In <ArrowRight />
          </button>

          <div className="login-divider"><span>or continue with</span></div>

          <div className="login-social-row">
            <button className="login-social-btn" onClick={() => alert("Google Login Demo")}>
              <FcGoogle size={24} />
            </button>
            <button className="login-social-btn" onClick={() => alert("Facebook Login Demo")}>
              <FaFacebookF size={24} />
            </button>
          </div>

          <p className="login-foot-text">
            No account?{" "}
            <Link className="login-foot-link" to="/signup">
              Create one free →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
