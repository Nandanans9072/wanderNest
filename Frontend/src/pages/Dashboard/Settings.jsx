import { useState, useMemo, useEffect } from "react";
import "./Settings.css";
import {
  FaSlidersH,
  FaLock,
  FaPalette,
  FaGlobe,
  FaSave,
  FaKey,
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
  FaTimes,
  FaClock,
} from "react-icons/fa";

const INITIAL_SETTINGS = {
  siteName: "Kerala Tourism Admin",
  adminEmail: "admin@keralatourism.gov.in",
  defaultCurrency: "INR",
  timezone: "Asia/Kolkata",
  twoFactorEnabled: true,
  sessionTimeout: "30",
  accentColor: "#0e6f60",
  fontSize: "Medium",
  language: "English",
  dateFormat: "DD/MM/YYYY",
};

const TABS = [
  {
    id: "general",
    label: "General",
    description: "Site identity and admin contact",
    icon: FaSlidersH,
  },
  {
    id: "security",
    label: "Security",
    description: "Sign-in protection and passwords",
    icon: FaLock,
  },
  {
    id: "appearance",
    label: "Appearance",
    description: "Color and type for this dashboard",
    icon: FaPalette,
  },
  {
    id: "regional",
    label: "Regional",
    description: "Language, currency, and date format",
    icon: FaGlobe,
  },
];

const ACCENT_COLORS = [
  { name: "Teal", hex: "#0e6f60" },
  { name: "Indigo", hex: "#3d4f9e" },
  { name: "Clay", hex: "#a85a3a" },
  { name: "Olive", hex: "#5f7a3d" },
  { name: "Brass", hex: "#b8862b" },
  { name: "Plum", hex: "#7a3d6e" },
];

const FONT_SIZES = ["Small", "Medium", "Large"];
const CURRENCIES = ["INR", "USD", "EUR", "GBP", "AED"];
const TIMEZONES = [
  "Asia/Kolkata",
  "Asia/Dubai",
  "Asia/Singapore",
  "Europe/London",
  "America/New_York",
  "UTC",
];
const LANGUAGES = ["English", "Malayalam", "Hindi", "Tamil"];
const DATE_FORMATS = ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"];
const SESSION_TIMEOUTS = [
  { value: "15", label: "15 minutes" },
  { value: "30", label: "30 minutes" },
  { value: "60", label: "1 hour" },
  { value: "never", label: "Never" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`toggle-switch ${checked ? "toggle-switch--on" : ""}`}
      onClick={() => onChange(!checked)}
    >
      <span className="toggle-switch-knob" />
    </button>
  );
}

function Field({ label, error, children }) {
  return (
    <div className="field">
      <label className="field-label">{label}</label>
      {children}
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

function GeneralPanel({ settings, onChange, emailError }) {
  return (
    <div className="panel-grid panel-grid--2col">
      <Field label="Site name">
        <input
          className="input"
          value={settings.siteName}
          onChange={(e) => onChange("siteName", e.target.value)}
        />
      </Field>
      <Field label="Admin email" error={emailError}>
        <input
          className={`input ${emailError ? "input--error" : ""}`}
          type="email"
          value={settings.adminEmail}
          onChange={(e) => onChange("adminEmail", e.target.value)}
        />
      </Field>
    </div>
  );
}

function SecurityPanel({ settings, onChange }) {
  const [showPasswordFields, setShowPasswordFields] = useState(false);
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [showPw, setShowPw] = useState(false);
  const [pwError, setPwError] = useState("");
  const [pwSaved, setPwSaved] = useState(false);

  const handlePasswordSave = () => {
    if (!pw.current || !pw.next || !pw.confirm) {
      setPwError("Fill in all password fields");
      return;
    }
    if (pw.next.length < 8) {
      setPwError("New password must be at least 8 characters");
      return;
    }
    if (pw.next !== pw.confirm) {
      setPwError("New password and confirmation don't match");
      return;
    }
    setPwError("");
    setPw({ current: "", next: "", confirm: "" });
    setShowPasswordFields(false);
    setPwSaved(true);
    setTimeout(() => setPwSaved(false), 2000);
  };

  return (
    <>
      <div className="row-card">
        <div>
          <div className="row-card-title">Two-factor authentication</div>
          <div className="row-card-subtitle">
            {settings.twoFactorEnabled
              ? "Enabled — a code is required at sign-in"
              : "Disabled — sign-in uses password only"}
          </div>
        </div>
        <Toggle
          checked={settings.twoFactorEnabled}
          onChange={(val) => onChange("twoFactorEnabled", val)}
          label="Two-factor authentication"
        />
      </div>

      <Field label="Auto sign-out after">
        <select
          className="select select--compact"
          value={settings.sessionTimeout}
          onChange={(e) => onChange("sessionTimeout", e.target.value)}
        >
          {SESSION_TIMEOUTS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </Field>

      <div className="divider" />

      {!showPasswordFields ? (
        <button
          type="button"
          className="link-btn"
          onClick={() => setShowPasswordFields(true)}
        >
          <FaKey /> Change password
        </button>
      ) : (
        <div className="password-fields">
          <Field label="Current password">
            <input
              className="input"
              type={showPw ? "text" : "password"}
              value={pw.current}
              onChange={(e) =>
                setPw((p) => ({ ...p, current: e.target.value }))
              }
            />
          </Field>
          <div className="panel-grid panel-grid--2col">
            <Field label="New password">
              <input
                className="input"
                type={showPw ? "text" : "password"}
                value={pw.next}
                onChange={(e) =>
                  setPw((p) => ({ ...p, next: e.target.value }))
                }
              />
            </Field>
            <Field label="Confirm new password">
              <input
                className="input"
                type={showPw ? "text" : "password"}
                value={pw.confirm}
                onChange={(e) =>
                  setPw((p) => ({ ...p, confirm: e.target.value }))
                }
              />
            </Field>
          </div>

          {pwError && <span className="field-error">{pwError}</span>}

          <div className="password-fields-actions">
            <button
              type="button"
              className="link-btn link-btn--muted"
              onClick={() => setShowPw((s) => !s)}
            >
              {showPw ? <FaEyeSlash /> : <FaEye />}{" "}
              {showPw ? "Hide" : "Show"} passwords
            </button>
            <div className="password-fields-buttons">
              <button
                type="button"
                className="btn btn--ghost btn--small"
                onClick={() => {
                  setShowPasswordFields(false);
                  setPwError("");
                  setPw({ current: "", next: "", confirm: "" });
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn--primary btn--small"
                onClick={handlePasswordSave}
              >
                {pwSaved ? <FaCheckCircle /> : null} Update password
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function AppearancePanel({ settings, onChange }) {
  return (
    <>
      <Field label="Accent color">
        <div className="swatch-row">
          {ACCENT_COLORS.map((c) => (
            <button
              key={c.hex}
              type="button"
              className={`swatch ${
                settings.accentColor === c.hex ? "swatch--active" : ""
              }`}
              style={{ "--swatch-color": c.hex }}
              title={c.name}
              aria-label={c.name}
              onClick={() => onChange("accentColor", c.hex)}
            />
          ))}
        </div>
      </Field>

      <Field label="Font size">
        <div className="segmented">
          {FONT_SIZES.map((size) => (
            <button
              key={size}
              type="button"
              className={`segmented-option ${
                settings.fontSize === size ? "segmented-option--active" : ""
              }`}
              onClick={() => onChange("fontSize", size)}
            >
              {size}
            </button>
          ))}
        </div>
      </Field>

      <div className="preview">
        <div className="preview-label">Preview</div>
        <div
          className="preview-box"
          style={{
            fontSize:
              settings.fontSize === "Small"
                ? "13px"
                : settings.fontSize === "Large"
                ? "17px"
                : "15px",
          }}
        >
          <div className="preview-title">{settings.siteName}</div>
          <button type="button" className="preview-btn">
            Sample button
          </button>
        </div>
      </div>
    </>
  );
}

function RegionalPanel({ settings, onChange }) {
  return (
    <div className="panel-grid panel-grid--2col">
      <Field label="Default currency">
        <select
          className="select"
          value={settings.defaultCurrency}
          onChange={(e) => onChange("defaultCurrency", e.target.value)}
        >
          {CURRENCIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Timezone">
        <select
          className="select"
          value={settings.timezone}
          onChange={(e) => onChange("timezone", e.target.value)}
        >
          {TIMEZONES.map((tz) => (
            <option key={tz} value={tz}>
              {tz}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Language">
        <select
          className="select"
          value={settings.language}
          onChange={(e) => onChange("language", e.target.value)}
        >
          {LANGUAGES.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Date format">
        <select
          className="select"
          value={settings.dateFormat}
          onChange={(e) => onChange("dateFormat", e.target.value)}
        >
          {DATE_FORMATS.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </Field>
    </div>
  );
}

function relativeTime(date) {
  if (!date) return null;
  const seconds = Math.floor((Date.now() - date) / 1000);
  if (seconds < 5) return "just now";
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [savedSettings, setSavedSettings] = useState(INITIAL_SETTINGS);
  const [lastSavedAt, setLastSavedAt] = useState(null);
  const [toast, setToast] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [, forceTick] = useState(0);

  const isDirty = useMemo(
    () => JSON.stringify(settings) !== JSON.stringify(savedSettings),
    [settings, savedSettings]
  );

  useEffect(() => {
    if (!confirmReset) return;
    const t = setTimeout(() => setConfirmReset(false), 3000);
    return () => clearTimeout(t);
  }, [confirmReset]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  // keep the "saved Xm ago" label fresh
  useEffect(() => {
    const t = setInterval(() => forceTick((n) => n + 1), 30000);
    return () => clearInterval(t);
  }, []);

  const handleChange = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    if (key === "adminEmail") {
      setEmailError(
        value && !EMAIL_RE.test(value) ? "Enter a valid email address" : ""
      );
    }
  };

  const handleSave = () => {
    if (settings.adminEmail && !EMAIL_RE.test(settings.adminEmail)) {
      setEmailError("Enter a valid email address");
      setToast({ type: "error", message: "Fix the errors before saving" });
      return;
    }
    setSavedSettings(settings);
    setLastSavedAt(Date.now());
    setToast({ type: "success", message: "Settings saved" });
  };

  const handleResetClick = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setSettings(INITIAL_SETTINGS);
    setSavedSettings(INITIAL_SETTINGS);
    setEmailError("");
    setConfirmReset(false);
    setToast({ type: "success", message: "Settings reset to defaults" });
  };

  const activeTabMeta = TABS.find((t) => t.id === activeTab);

  return (
    <div className="page">
      <div className="page-title-box-booking">
        <h1 className="page-title">Settings</h1>
      </div>

      <div
        className="settings-shell"
        style={{ "--accent": settings.accentColor }}
      >
        <nav className="settings-nav" aria-label="Settings sections">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                className={`settings-nav-item ${
                  active ? "settings-nav-item--active" : ""
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="settings-nav-icon">
                  <Icon />
                </span>
                <span className="settings-nav-text">
                  <span className="settings-nav-label">{tab.label}</span>
                  <span className="settings-nav-desc">
                    {tab.description}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>

        <div className="settings-panel">
          <div className="settings-panel-card">
            <div className="settings-panel-head">
              <h2 className="settings-panel-title">{activeTabMeta.label}</h2>
              <p className="settings-panel-subtitle">
                {activeTabMeta.description}
              </p>
            </div>

            {activeTab === "general" && (
              <GeneralPanel
                settings={settings}
                onChange={handleChange}
                emailError={emailError}
              />
            )}
            {activeTab === "security" && (
              <SecurityPanel settings={settings} onChange={handleChange} />
            )}
            {activeTab === "appearance" && (
              <AppearancePanel settings={settings} onChange={handleChange} />
            )}
            {activeTab === "regional" && (
              <RegionalPanel settings={settings} onChange={handleChange} />
            )}
          </div>

          <div className="settings-footer">
            <div className="settings-footer-status">
              {isDirty ? (
                <span className="settings-status settings-status--dirty">
                  Unsaved changes
                </span>
              ) : lastSavedAt ? (
                <span className="settings-status settings-status--saved">
                  <FaClock /> Saved {relativeTime(lastSavedAt)}
                </span>
              ) : null}
            </div>
            <div className="settings-footer-actions">
              <button
                type="button"
                className={`btn btn--ghost ${
                  confirmReset ? "btn--danger-ghost" : ""
                }`}
                onClick={handleResetClick}
              >
                {confirmReset ? "Confirm reset" : "Reset"}
              </button>
              <button
                type="button"
                className="btn btn--primarys"
                onClick={handleSave}
                disabled={!isDirty}
              >
                <FaSave /> Save settings
              </button>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div className={`settings-toast settings-toast--${toast.type}`}>
          {toast.type === "success" ? <FaCheckCircle /> : <FaTimes />}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}