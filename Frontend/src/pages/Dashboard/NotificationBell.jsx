import React, { useEffect, useMemo, useRef, useState } from "react";
import "./NotificationBell.css";
import {
  FaBell,
  FaClock,
  FaTimesCircle,
  FaStar,
  FaUserCircle,
} from "react-icons/fa";

/**
 * Reads from localStorage so it reacts to your login page without
 * needing a global auth context:
 *   localStorage.setItem("isLoggedIn", "true")
 *   localStorage.setItem("userName", "Admin")
 *   localStorage.setItem("justLoggedIn", "true")   // set ONLY at the moment of login
 *
 * "justLoggedIn" is consumed once (cleared right after showing the
 * welcome notification) so it doesn't reappear on every refresh.
 */
export default function NotificationBell({ bookings = [], reviews = [] }) {
  const [open, setOpen] = useState(false);
  const [readIds, setReadIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("readNotificationIds") || "[]");
    } catch {
      return [];
    }
  });
  const [welcome, setWelcome] = useState(null);
  const panelRef = useRef(null);

  // Welcome notification, fired once per login
  useEffect(() => {
    const justLoggedIn = localStorage.getItem("justLoggedIn") === "true";
    if (justLoggedIn) {
      const name = localStorage.getItem("userName") || "Admin";
      setWelcome({
        id: `welcome-${Date.now()}`,
        type: "welcome",
        title: `Welcome back, ${name}`,
        detail: "Here's what changed since your last visit.",
      });
      localStorage.removeItem("justLoggedIn");
    }
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const dataNotifications = useMemo(() => {
    const fromBookings = bookings
      .filter((b) => b.status === "Pending" || b.status === "Cancelled")
      .map((b) => ({
        id: `booking-${b.id}`,
        type: b.status === "Pending" ? "pending" : "cancelled",
        title:
          b.status === "Pending"
            ? `New pending booking — ${b.customerName || b.name || "a traveler"}`
            : `Booking cancelled — ${b.customerName || b.name || "a traveler"}`,
        detail: b.packageName || b.package || "",
      }));

    const fromReviews = reviews
      .filter((r) => r.rating <= 2)
      .map((r) => ({
        id: `review-${r.id}`,
        type: "lowRating",
        title: `Low rating from ${r.user}`,
        detail: r.comment || "",
      }));

    return [...fromBookings, ...fromReviews];
  }, [bookings, reviews]);

  const allNotifications = useMemo(() => {
    return welcome ? [welcome, ...dataNotifications] : dataNotifications;
  }, [welcome, dataNotifications]);

  const unreadCount = allNotifications.filter(
    (n) => !readIds.includes(n.id)
  ).length;

  function markAllRead() {
    const ids = allNotifications.map((n) => n.id);
    setReadIds(ids);
    localStorage.setItem("readNotificationIds", JSON.stringify(ids));
  }

  function markOneRead(id) {
    const next = [...new Set([...readIds, id])];
    setReadIds(next);
    localStorage.setItem("readNotificationIds", JSON.stringify(next));
  }

  function iconFor(type) {
    switch (type) {
      case "welcome":
        return <FaUserCircle />;
      case "pending":
        return <FaClock />;
      case "cancelled":
        return <FaTimesCircle />;
      case "lowRating":
        return <FaStar />;
      default:
        return <FaBell />;
    }
  }

  function toneFor(type) {
    switch (type) {
      case "welcome":
        return "mint";
      case "pending":
        return "gold";
      case "cancelled":
        return "pink";
      case "lowRating":
        return "sky";
      default:
        return "mint";
    }
  }

  return (
    <div className="notif-wrap" ref={panelRef}>
      <button
        className="notif-bell-btn"
        onClick={() => setOpen((v) => !v)}
        aria-label="Notifications"
      >
        <FaBell />
        {unreadCount > 0 && (
          <span className="notif-badge">{unreadCount}</span>
        )}
      </button>

      {open && (
        <div className="notif-panel">
          <div className="notif-panel-head">
            <span>Notifications</span>
            {unreadCount > 0 && (
              <button className="notif-mark-all" onClick={markAllRead}>
                Mark all read
              </button>
            )}
          </div>

          <div className="notif-list">
            {allNotifications.length === 0 && (
              <div className="notif-empty">You're all caught up.</div>
            )}

            {allNotifications.map((n) => {
              const isRead = readIds.includes(n.id);
              return (
                <div
                  key={n.id}
                  className={`notif-item ${isRead ? "is-read" : ""}`}
                  onClick={() => markOneRead(n.id)}
                >
                  <div className={`notif-icon ${toneFor(n.type)}`}>
                    {iconFor(n.type)}
                  </div>
                  <div className="notif-text">
                    <div className="notif-title">{n.title}</div>
                    {n.detail && (
                      <div className="notif-detail">{n.detail}</div>
                    )}
                  </div>
                  {!isRead && <span className="notif-dot" />}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}