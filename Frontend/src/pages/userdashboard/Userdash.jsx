import React, { useState, useEffect, useRef } from "react";
import { useNavigate , useLocation } from "react-router-dom";
import "./Userdash.css";
import axios from "axios";
import {
  IconCompass, IconHome, IconMap2, IconTicket, IconHeart,
  IconSearch, IconBell, IconCircleCheck, IconClock, IconHeartFilled,
  IconArrowRight, IconMapPin, IconStar, IconStarFilled, IconPlayerPlay,
  IconPlayerPause, IconLogout, IconSettings,
} from "@tabler/icons-react";



const filters = ["All", "Classic", "Wildlife", "Beach", "Heritage", "Premium"];


const navItems = [
  { label: "Home", icon: IconHome, path: "/userdashboard" },
  { label: "Explore", icon: IconMap2, path: "/explore" },
  { label: "Bookings", icon: IconTicket, path: "/bookings" },
  { label: "Saved", icon: IconHeart, path: "/saved" },

];

function StarRating({ rating }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <span className="user-stars">
      {stars.map((s) =>
        s <= Math.round(rating) ? <IconStarFilled key={s} size={11} /> : <IconStar key={s} size={11} />
      )}
    </span>
  );
}

export default function UserDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });
  const avatarMenuRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [saved, setSaved] = useState(new Set([2]));
  const [playing, setPlaying] = useState(true);
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);

  const [recommended, setRecommended] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  

  const avatarInitials = user?.name
    ? user.name
        .split(" ")
        .filter(Boolean)
        .map((word) => word[0])
        .join("")
        .toUpperCase()
    : "U";

  const toggleSave = (id) => {
    setSaved((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

useEffect(() => {
  const fetchPackages = async () => {
    try {
      const res = await axios.get("http://localhost:4000/packages");

      console.log(res.data);

      setRecommended(res.data.packages);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  fetchPackages();
}, []);
useEffect(() => {
  if (!user) return;

  const fetchRecentBookings = async () => {
    try {
      const res = await axios.get(
        `http://localhost:4000/bookings/${user.id}`
      );

      setRecentBookings(res.data.bookings);
    } catch (err) {
      console.log(err);
    }
  };

  fetchRecentBookings();
}, [user]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (avatarMenuRef.current && !avatarMenuRef.current.contains(event.target)) {
        setAvatarMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const visibleTrips =
    activeFilter === "All"
      ? recommended
      : recommended.filter((t) => t.category === activeFilter);

  const homeTrips = visibleTrips.slice(0, 4);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  const handleSettings = () => {
    setAvatarMenuOpen(false);
    navigate("/settings");
  };

  return (
    <div className="user-dashboard">
      <header className="user-topnav">
        <div className="user-brand">
          <span className="login-logo-mark">◈</span>
          <span className="user-brand-name">WandrNest</span>
        </div>

        <nav className="user-nav">
{navItems.map(({ label, icon: Icon, path }) => (
  <button
    key={label}
    type="button"
    onClick={() => navigate(path)}
    className={`user-nav-item ${
      location.pathname === path ? "user-nav-item-active" : ""
    }`}
  >
    <Icon size={14} />
    <span>{label}</span>
  </button>
))}
        </nav>

        <div className="user-topnav-actions">
          <div className="user-search">
            <IconSearch size={15} />
            <input type="text" placeholder="Search destinations" />
          </div>
          <button className="user-icon-btn" aria-label="Notifications">
            <IconBell size={18} />
            <span className="user-notif-dot" />
          </button>
          <div className="user-avatar-menu" ref={avatarMenuRef}>
            <button
              className="user-avatar-btn"
              type="button"
              onClick={() => setAvatarMenuOpen((open) => !open)}
              aria-label="Open user menu"
              aria-expanded={avatarMenuOpen}
            >
              <div className="user-avatar">
                {avatarInitials}
              </div>
            </button>
            {avatarMenuOpen && (
              <div className="user-avatar-dropdown" role="menu" aria-label="User options">
                <button type="button" className="user-avatar-dropdown-item" onClick={handleSettings}>
                  <IconSettings size={15} />
                  <span>Settings</span>
                </button>
                <button type="button" className="user-avatar-dropdown-item" onClick={handleLogout}>
                  <IconLogout size={15} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="user-content">
        <div className="user-welcome-row">
          <div>
<h1>
  Welcome back, <span className="user-name">{user?.name || "Guest"}</span>
</h1>
            <div className="user-pills-row">
             <p className="user-under">Explore the kerala</p>
              
            </div>
          </div>

          <div className="user-hero-stats">
            <div className="user-stat-card">
              <p className="user-stat-label">Trips taken</p>
              <p className="user-stat-value">7</p>
            </div>
            <div className="user-stat-card">
              <p className="user-stat-label">Saved</p>
              <p className="user-stat-value">{saved.size + 11}</p>
            </div>
            <div className="user-stat-card">
              <p className="user-stat-label">Loyalty points</p>
              <p className="user-stat-value">2,480</p>
            </div>
          </div>
        </div>

        <div className="user-main-grid">
          <div className="user-col">
            <div className="user-hero">
              <div className="user-hero-text">
                <p className="user-hero-label">Upcoming trip</p>
                <p className="user-hero-title">Munnar tea trail, 3 days</p>
                <p className="user-hero-meta">
                  <IconMapPin size={13} /> Jul 14 – Jul 16 · 2 guests
                </p>
                <button className="user-btn user-btn-primary">
                  View itinerary <IconArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>

          <div className="user-col">
            


          </div>

          <div className="user-col">
            <div className="user-onboarding-panel">
              <div className="user-onboarding-head">
                <p>Recent bookings</p>
                
              </div>
              <div className="user-onboarding-bars">
                <div className="user-ob-bar user-ob-bar-1" />
              
              </div>
              <div className="user-task-list">

  {recentBookings.length === 0 ? (

    <p>No Recent Bookings</p>

  ) : (

    recentBookings.slice(0, ).map((booking) => (

      <div key={booking.id} className="user-task-row">

        <span className="user-task-icon">
          {booking.booking_status === "Confirmed" ? (
            <IconCircleCheck size={14} />
          ) : (
            <IconClock size={14} />
          )}
        </span>

        <div className="user-task-text">
          <p className="user-task-label">
            {booking.Package?.name}
          </p>

          <p className="user-task-time">
            {booking.travel_date}
          </p>
        </div>

        <span
          className={`user-status-pill ${
            booking.booking_status === "Confirmed"
              ? "user-status-success"
              : "user-status-warning"
          }`}
        >
          {booking.booking_status || "Pending"}
        </span>

      </div>

    ))

  )}

</div>
            </div>
          </div>
        </div>

        <div className="user-section-row">
          <h3 className="user-section-heading">Recommended for you</h3>
          <div className="user-filter-stack">
            <div className="user-filter-chips">
              {filters.map((f) => (
                <button
                  key={f}
                  className={`user-chip ${activeFilter === f ? "user-chip-active" : ""}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
            <a className="user-view-all-link" href="/#packages">
              View all
            </a>
          </div>
        </div>

        <section className="user-recommended-grid">
          {loading && <p>Loading packages…</p>}
          {!loading && homeTrips.length === 0 && <p>No packages found.</p>}
          {homeTrips.map((item) => (
            <article key={item.id} className="user-rec-card">
              <div
                className={`user-rec-thumb ${item.color}`}
                style={{ backgroundImage: `url(${item.image})` }}
              >
                <button
                  className={`user-save-btn ${saved.has(item.id) ? "user-save-btn-active" : ""}`}
                  onClick={() => toggleSave(item.id)}
                  aria-label="Save trip"
                >
                  {saved.has(item.id) ? <IconHeartFilled size={15} /> : <IconHeart size={15} />}
                </button>
                <span className="user-rec-tag">{item.category}</span>
              </div>
              <div className="user-rec-body">
                <p className="user-rec-title">{item.name}</p>
                <p className="user-rec-place">{item.destinations}</p>
                <div className="user-rec-rating-row">
                  <StarRating rating={item.rating} />
                  <span className="user-rec-rating-text">{item.rating} ({item.reviews})</span>
                </div>
                <div className="user-rec-footer">
                  <span className="user-rec-meta">{item.duration} Days</span>
                  <span className="user-rec-price">₹{Number(item.original_price).toLocaleString("en-IN")}</span>
                </div>
              </div>
            </article>
          ))}
        </section>

      </main>
    </div>
  );
}