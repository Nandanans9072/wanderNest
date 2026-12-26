import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Tourismdashboard.css";
import axios from "axios";

import {
  FaHome,
  FaMapMarkerAlt,
  FaBoxOpen,
  FaUsers,
  FaCommentDots,
  FaClipboardList,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
  FaBell,
} from "react-icons/fa";

import {
  notifyPackageAdded,
  notifyPackageUpdated,
  notifyPackageDeleted,
} from "./NotificationEvents";

import Dashboard from "./Dashboard";
import TouristPackages from "./Packages";
import Users from "./Users";
import Reviews from "./Reviews";
import Bookings from "./Bookings";
import Settings from "./Settings";

import { PACKAGES, USERS, REVIEWS, BOOKINGS } from "./data";

export default function TourismDashboard() {
  const [active, setActive] = useState("dashboard");
  const [expanded, setExpanded] = useState(true);
  const [packages, setPackages] = useState([]);
  const [reviews, setReviews] = useState(REVIEWS);
  const [showNotifications, setShowNotifications] = useState(false);

  const navigate = useNavigate();
const fetchPackages = async () => {
  try {
    const response = await axios.get("http://localhost:4000/packages");

    const formattedPackages = response.data.packages.map((pkg) => ({
      ...pkg,
      includes: pkg.includes
        ? pkg.includes.split(",")
        : [],
    }));

    setPackages(formattedPackages);
  } catch (error) {
    console.error("Error fetching packages:", error);
  }
};
  

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  // ✅ ONLY ONE notifications declaration (as state)
  const [notifications, setNotifications] = useState([
    { id: 1, title: "New booking received", desc: "A new booking was confirmed", time: "2 min ago" },
    { id: 2, title: "Package updated", desc: "Backwater Bliss was edited", time: "15 min ago" },
    { id: 3, title: "Review submitted", desc: "A new review was added", time: "1 hour ago" },
  ]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const NAV = [
    { id: "dashboard", label: "Dashboard", icon: <FaHome /> },
    { id: "packages", label: "Packages", icon: <FaBoxOpen /> },
    { id: "users", label: "Users", icon: <FaUsers /> },
    { id: "bookings", label: "Bookings", icon: <FaClipboardList /> },
    { id: "settings", label: "Settings", icon: <FaCog /> },
    { id: "logout", label: "Logout", icon: <FaSignOutAlt /> },
  ];

  const pageMap = {
    dashboard: <Dashboard users={USERS} bookings={BOOKINGS} packages={packages} reviews={reviews} setReviews={setReviews}  setActive={setActive}/>,
    packages: <TouristPackages packages={packages} setPackages={setPackages} />,
    users: <Users users={USERS} />,
    bookings: <Bookings bookings={BOOKINGS} />,
    settings: <Settings />,
  };

  const handleNavClick = (id) => {
    if (id === "logout") {
      handleLogout();
      return;
    }
    setActive(id);
  };

  const notificationRef = useRef(null);
  useEffect(() => {
  fetchPackages();
}, []);
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // ✅ Listen for new notifications
  useEffect(() => {
    const handleNewNotification = (event) => {
      const { title, desc, time } = event.detail;
      const newNotification = {
        id: notifications.length + 1,
        title,
        desc,
        time,
      };
      setNotifications((prev) => [...prev, newNotification]);
      setShowNotifications(true);
    };

    window.addEventListener("new-notification", handleNewNotification);

    return () => {
      window.removeEventListener("new-notification", handleNewNotification);
    };
  }, [notifications]);

  return (
    <div className="dashboard">
      <aside
        className={`sidebar ${expanded ? "expanded" : "collapsed"}`}
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
      >
        <div className="sidebar-logo">
          <span className="logo-icon">◈</span>
          <span className="sidebar-logo-text">WandrNest</span>
        </div>

        <nav className="sidebar-nav">
          {NAV.map((item) => (
            <div
              key={item.id}
              className={`nav-item ${active === item.id ? "active" : ""} ${item.id === "logout" ? "logout-item" : ""}`}
              onClick={() => handleNavClick(item.id)}
              title={!expanded ? item.label : ""}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </div>
          ))}
        </nav>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="topbar-left">
            <h2 className="topbar-brand">WandrNest</h2>
            <span className="topbar-site">Kerala Tourism Admin</span>
          </div>

          <div className="topbar-right">
            <div className="notification-wrap" ref={notificationRef}>
              <button
                className="notification-btn"
                onClick={() => setShowNotifications((prev) => !prev)}
                aria-label="Notifications"
              >
                <span className="notification-icon">
                  <FaBell />
                </span>
                <span className="notification-badge">{notifications.length}</span>
              </button>

              {showNotifications && (
                <div className="notification-dropdown">
                  <div className="notification-head">
                    <span>Notifications</span>
                    <button
                      className="notification-clear"
                      onClick={() => setShowNotifications(false)}
                    >
                      Mark all read
                    </button>
                  </div>

                  <div className="notification-list">
                    {notifications.map((n) => (
                      <div key={n.id} className="notification-item">
                        <div className="notification-dot" />
                        <div className="notification-content">
                          <div className="notification-title">{n.title}</div>
                          <div className="notification-desc">{n.desc}</div>
                          <div className="notification-time">{n.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="topbar-avatar">KT</div>
          </div>
        </header>

        {pageMap[active]}
      </div>
    </div>
  );
}