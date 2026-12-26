import React, { useState } from 'react';
import axios from "axios";

import { useFormik } from 'formik';
import * as Yup from 'yup';
import './Signup.css';
import { Eye, EyeOff, Mail, Lock, ArrowRight,User } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa";
import { useNavigate } from "react-router-dom";



// ── Yup validation schema ──────────────────────────────
const SignupSchema = Yup.object({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .required('Name is required'),

  email: Yup.string()
    .email('Invalid email format')
    .required('Email is required'),

  password: Yup.string()
    .min(8, 'Password must be at least 8 characters')
    .required('Password is required'),



  agreeTerms: Yup.boolean()
    .oneOf([true], 'You must agree to the terms')
    .required('You must agree to the terms'),
});

// ── password strength helper ───────────────────────────
const getPasswordStrength = (password) => {
  if (!password) return 0;
  let strength = 0;
  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;
  return strength;
};

const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong', 'Excellent'];
const strengthColors = ['#f87171', '#fbbf24', '#4ade80', '#4ade80', '#4ade80'];

// ── component ─────────────────────────────────────────
const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      agreeTerms: false,
    },
    validationSchema: SignupSchema,
    validateOnBlur: true,      // validate when field loses focus
    validateOnChange: false,   // don't validate on every keystroke
   /* onSubmit: (values, { resetForm }) => {
      // simulate API call success
      console.log('Form submitted:', values);

      // ── Save so Login.jsx can greet this person by name ──
      localStorage.setItem("app_userName", values.name);
      localStorage.setItem("app_userEmail", values.email);

      showToast('success', 'Account created successfully!');
      resetForm();
      setTimeout(() => {
      navigate("/login");
    }, 1500);
    },*/
  onSubmit: async (values, { resetForm }) => {

  try {

    const response = await axios.post(
      "http://localhost:4000/signup",
      {
        name: values.name,
        email: values.email,
        password: values.password,
      }
    );

    if (response.data.success) {

      showToast("success", response.data.message);

      resetForm();

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    }

  } catch (error) {

    console.log(error);

    showToast(
      "error",
      error.response?.data?.message || "Signup Failed"
    );
  }
},
  });

  // helper: show error only if field was touched
  const fieldError = (name) =>
    formik.touched[name] && formik.errors[name] ? formik.errors[name] : null;

  const strength = getPasswordStrength(formik.values.password);

  return (
    <div className="signup-root">
      <div className="signup-bg-layer">
        <div className="signup-auth-container signup-bg-image" />
      </div>

      <div className="signup-card-wrap">
        <div className="signup-card-logo">
          <span className="signup-logo-mark">◈</span>
          <span className="signup-logo-name">WandrNest</span>
        </div>

        <div className="signup-card">
          

          <h1 className="signup-heading">
            Create <span className="signup-hl">Account</span>
          </h1>

          <p className="signup-subtext">
            Join us to access exclusive features and tools
          </p>

          {/* ── Formik form ── */}
          <form className="signup-form" onSubmit={formik.handleSubmit} noValidate>

            {/* Name */}
            <div className="signup-field">
              <div className="signup-inp-wrap">
                <User className='inp-ico' size={15} />
                <input
                  type="text"
                  name="name"
                  className={`signup-inp${fieldError('name') ? ' signup-inp--err' : ''}`}
                  placeholder="Full name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </div>
              {fieldError('name') && (
                <span className="signup-err-msg">{fieldError('name')}</span>
              )}
            </div>

            {/* Email */}
            <div className="signup-field">
              <div className="signup-inp-wrap">
                <Mail className="inp-ico" size={15} />
                <input
                  type="email"
                  name="email"
                  className={`signup-inp${fieldError('email') ? ' signup-inp--err' : ''}`}
                  placeholder="Email address"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </div>
              {fieldError('email') && (
                <span className="signup-err-msg">{fieldError('email')}</span>
              )}
            </div>

            {/* Password */}
            <div className="signup-field">
              <div className="signup-inp-wrap">
                <Lock className="inp-ico" size={15} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  className={`signup-inp${fieldError('password') ? ' signup-inp--err' : ''}`}
                  placeholder="Password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  onKeyDown={(e) => e.key === "Enter" && formik.handleSubmit()}
                />
              <button
  type="button"
  className="signup-eye"
  onClick={() => setShowPassword((p) => !p)}
>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
              </div>
             {formik.touched.password && formik.errors.password && (
              <span className="err-msg">{formik.errors.password}</span>
            )} 

              {formik.values.password && (
                <div className="signup-strength">
                  <div className="signup-s-bars">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="signup-s-seg"
                        style={{
                          background: i < strength
                            ? strengthColors[strength - 1]
                            : 'rgba(255,255,255,0.1)',
                        }}
                      />
                    ))}
                  </div>
                  <span className="signup-s-lbl">
                    {strengthLabels[strength - 1] || 'Weak'}
                  </span>
                </div>
              )}
            </div>

            {/* Terms checkbox */}
            <div className="signup-row-apart">
              <label className="signup-chk-lbl">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formik.values.agreeTerms}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                I agree to the Terms
              </label>
              {fieldError('agreeTerms') && (
                <span className="signup-err-msg">{fieldError('agreeTerms')}</span>
              )}
            </div>

            <button
              type="submit"
              className="signup-btn-primary"
              disabled={formik.isSubmitting}
            >
              {formik.isSubmitting ? 'Creating...' : 'Sign Up'}
            </button>
          </form>

          <div className="signup-divider">or continue with</div>

    <div className="social-row-signup">
              <button className="social-btn-signup" onClick={() => alert("Google Login Demo")}>
                <FcGoogle size={24} />
              </button>
              <button className="social-btn-signup" onClick={() => alert("Facebook Login Demo")}>
                <FaFacebookF size={24} />
              </button>
            </div>

    

          <p className="signup-foot-text">
            Already have an account?{' '}
            <button
  type="button"
  className="signup-foot-link"
  onClick={() => navigate('/login')}
>
  Sign in
</button>
          </p>
        </div>

        {/* <button className="signup-ghost">← Back to home</button> */}

        {toast && (
          <div className={`signup-toast signup-toast--${toast.type}`}>
            <span className="signup-toast-icon">
              {toast.type === 'success' ? '✓' : '✕'}
            </span>
            <span className="signup-toast-msg">{toast.message}</span>
            <button className="signup-toast-close" onClick={() => setToast(null)}>×</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Signup;