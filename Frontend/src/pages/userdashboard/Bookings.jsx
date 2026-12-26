import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./Userdash.css";
import "./Bookings.css";
import {
  IconHome, IconMap2, IconTicket, IconHeart, IconMessageCircle,
  IconSearch, IconBell, IconLogout, IconSettings,
  IconMapPin, IconCalendarEvent, IconClock, IconStarFilled,
  IconUser, IconUsers, IconPhone, IconCreditCard, IconEdit, IconX,
  IconTicketOff, IconLoader2,
} from "@tabler/icons-react";

const navItems = [
  { label: "Home", icon: IconHome, path: "/userdashboard" },
  { label: "Explore", icon: IconMap2, path: "/explore" },
  { label: "Bookings", icon: IconTicket, path: "/bookings" },
  { label: "Saved", icon: IconHeart, path: "/saved" },
];

export default function Bookings() {
  const navigate = useNavigate();
  const location = useLocation();
  const avatarMenuRef = useRef(null);

  const [user] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const avatarInitials = user?.name
    ? user.name
        .split(" ")
        .filter(Boolean)
        .map((word) => word[0])
        .join("")
        .toUpperCase()
    : "U";

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (avatarMenuRef.current && !avatarMenuRef.current.contains(event.target)) {
        setAvatarMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      setError("Please log in to see your bookings.");
      return;
    }
    fetchBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`http://localhost:4000/bookings/${user.id}`);
      setBookings(res.data.bookings || []);
    } catch (err) {
      console.error("Error fetching bookings:", err);
      setError("Couldn't load your bookings. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
              <div className="user-avatar">{avatarInitials}</div>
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

      <main className="user-content bookings-page">
        <div className="bookings-header">
          <div>
            <h2>My bookings</h2>
            <p className="bookings-subheading">
              {bookings.length > 0
                ? `${bookings.length} trip${bookings.length === 1 ? "" : "s"} booked`
                : "Track and manage every trip you've booked"}
            </p>
          </div>
        </div>

        {loading && (
          <div className="bookings-state">
            <IconLoader2 size={26} className="bookings-spinner" />
            <p>Loading your bookings…</p>
          </div>
        )}

        {!loading && error && (
          <div className="bookings-state">
            <p>{error}</p>
            {user?.id && (
              <button className="retry-btn" onClick={fetchBookings}>
                Try again
              </button>
            )}
          </div>
        )}

        {!loading && !error && bookings.length === 0 && (
          <div className="empty-booking">
            <IconTicketOff size={34} />
            <h3>No bookings yet</h3>
            <p>Once you book a trip, it'll show up here.</p>
            <button className="explore-btn" onClick={() => navigate("/explore")}>
              Explore trips
            </button>
          </div>
        )}

        {!loading && !error && bookings.length > 0 && (
          <div className="booking-list">
            {bookings.map((booking) => {
              const status = (booking.booking_status || "pending").toLowerCase();
              const payment = (booking.payment_status || "pending").toLowerCase();
              const isCancelled = status === "cancelled";
              const isPaid = payment === "success";

              return (
                <div className="booking-card" key={booking.id}>
                  <img
                    src={booking.Package?.image}
                    alt={booking.Package?.name}
                    className="booking-image"
                  />

                  <div className="booking-content">
                    <div className="booking-top">
                      <div>
                        <h3>{booking.Package?.name}</h3>
                        <p className="destination">
                          <IconMapPin size={14} />
                          {booking.Package?.destinations}
                        </p>
                      </div>
                      <div className="booking-badges">
                        <span className={`status status-${status}`}>{status}</span>
                        <span className={`payment payment-${payment}`}>{payment}</span>
                      </div>
                    </div>

                    <div className="booking-info">
                      <span>
                        <IconCalendarEvent size={15} /> {booking.travel_date}
                      </span>
                      <span>
                        <IconClock size={15} /> {booking.Package?.duration} days
                      </span>
                      <span>
                        <IconStarFilled size={15} /> {booking.Package?.rating}
                      </span>
                    </div>

                    <div className="booking-info">
                      <span>
                        <IconUser size={15} /> {booking.adults} adult
                        {booking.adults === 1 ? "" : "s"}
                      </span>
                      <span>
                        <IconUsers size={15} /> {booking.children} child
                        {booking.children === 1 ? "" : "ren"}
                      </span>
                      <span>
                        <IconPhone size={15} /> {booking.phone_number}
                      </span>
                    </div>

                    <div className="booking-bottom">
                      <h2>₹{Number(booking.total_amount).toLocaleString("en-IN")}</h2>

                      <div className="booking-actions">
                        <button className="pay-btn" disabled={isPaid || isCancelled}>
                          <IconCreditCard size={15} />
                          {isPaid ? "Paid" : "Pay now"}
                        </button>
                        <button className="edit-btn" disabled={isCancelled}>
                          <IconEdit size={15} />
                          Edit
                        </button>
                        <button className="cancel-btn" disabled={isCancelled}>
                          <IconX size={15} />
                          {isCancelled ? "Cancelled" : "Cancel"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}