import React, { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./Userdash.css";
import "./Explore.css";
import {
  IconHome, IconMap2, IconTicket, IconHeart, IconMessageCircle,
  IconSearch, IconBell, IconHeartFilled, IconMapPin, IconStar, IconStarFilled,
  IconLogout, IconSettings, IconClock, IconX, IconChevronDown, IconCircleCheck,
  IconMoodEmpty, IconAdjustmentsHorizontal,
} from "@tabler/icons-react";

const navItems = [
  { label: "Home", icon: IconHome, path: "/userdashboard" },
  { label: "Explore", icon: IconMap2, path: "/explore" },
  { label: "Bookings", icon: IconTicket, path: "/bookings" },
  { label: "Saved", icon: IconHeart, path: "/saved" },
];

const filters = ["All", "Classic", "Wildlife", "Beach", "Heritage", "Premium"];

const sortOptions = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rating" },
  { value: "duration", label: "Duration" },
];

function StarRating({ rating }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <span className="user-stars">
      {stars.map((s) =>
        s <= Math.round(rating || 0) ? (
          <IconStarFilled key={s} size={12} />
        ) : (
          <IconStar key={s} size={12} />
        )
      )}
    </span>
  );
}

export default function Explore() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });
  const avatarMenuRef = useRef(null);
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);

  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  const [navSearchTerm, setNavSearchTerm] = useState("");
  const [heroSearchTerm, setHeroSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [sortOption, setSortOption] = useState("recommended");
  const [sortMenuOpen, setSortMenuOpen] = useState(false);

  const [saved, setSaved] = useState(new Set());
  const [detailsPkg, setDetailsPkg] = useState(null);
  const [bookingPkg, setBookingPkg] = useState(null);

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
        setPackages(res.data.packages || []);
      } catch (err) {
        console.error("Error fetching packages:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (avatarMenuRef.current && !avatarMenuRef.current.contains(event.target)) {
        setAvatarMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  const handleSettings = () => {
    setAvatarMenuOpen(false);
    navigate("/settings");
  };

  const effectiveSearch = (heroSearchTerm || navSearchTerm).trim().toLowerCase();

  const visiblePackages = useMemo(() => {
    let result = [...packages];

    if (activeFilter !== "All") {
      result = result.filter((p) => p.category === activeFilter);
    }

    if (effectiveSearch) {
      result = result.filter((p) => {
        const haystack = `${p.name || ""} ${p.destinations || ""} ${p.category || ""}`.toLowerCase();
        return haystack.includes(effectiveSearch);
      });
    }

    switch (sortOption) {
      case "price-asc":
        result.sort((a, b) => (a.original_price || 0) - (b.original_price || 0));
        break;
      case "price-desc":
        result.sort((a, b) => (b.original_price || 0) - (a.original_price || 0));
        break;
      case "rating":
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "duration":
        result.sort((a, b) => (a.duration || 0) - (b.duration || 0));
        break;
      default:
        break;
    }

    return result;
  }, [packages, activeFilter, effectiveSearch, sortOption]);

  const currentSortLabel = sortOptions.find((o) => o.value === sortOption)?.label || "Recommended";

  return (
    <div className="user-dashboard explore-page">
      {/* ---------------- Top Navigation (reused from User Dashboard) ---------------- */}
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
            <input
              type="text"
              placeholder="Search destinations"
              value={navSearchTerm}
              onChange={(e) => setNavSearchTerm(e.target.value)}
            />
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

      {/* ---------------- Hero ---------------- */}
      <section className="explore-hero">
        <div className="explore-hero-overlay" />
        <div className="explore-hero-content">
          <p className="explore-hero-eyebrow">WandrNest &middot; Kerala</p>
          <h1 className="explore-hero-title">Explore Kerala</h1>
          <p className="explore-hero-subtitle">Find your next unforgettable journey.</p>

          <div className="explore-hero-search">
            <IconSearch size={19} className="explore-hero-search-icon" />
            <input
              type="text"
              placeholder="Search packages, destinations, or categories..."
              value={heroSearchTerm}
              onChange={(e) => setHeroSearchTerm(e.target.value)}
            />
            <button className="explore-hero-search-btn">Search</button>
          </div>
        </div>
      </section>

      {/* ---------------- Main content ---------------- */}
      <main className="explore-main">
        <div className="explore-toolbar">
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

          <div className="explore-sort">
            <button className="explore-sort-btn" onClick={() => setSortMenuOpen((v) => !v)}>
              <IconAdjustmentsHorizontal size={16} />
              <span>{currentSortLabel}</span>
              <IconChevronDown size={15} className={`explore-chev ${sortMenuOpen ? "open" : ""}`} />
            </button>
            {sortMenuOpen && (
              <div className="explore-sort-menu">
                {sortOptions.map((opt) => (
                  <button
                    key={opt.value}
                    className={`explore-sort-menu-item ${sortOption === opt.value ? "active" : ""}`}
                    onClick={() => {
                      setSortOption(opt.value);
                      setSortMenuOpen(false);
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <p className="explore-results-count">
          {loading
            ? "Loading packages..."
            : `${visiblePackages.length} package${visiblePackages.length !== 1 ? "s" : ""} found`}
        </p>

        {loading && (
          <div className="explore-grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <div className="explore-card explore-skeleton" key={i} />
            ))}
          </div>
        )}

        {!loading && visiblePackages.length === 0 && (
          <div className="explore-empty">
            <IconMoodEmpty size={38} />
            <p>No packages match your search. Try a different keyword or category.</p>
          </div>
        )}

        {!loading && visiblePackages.length > 0 && (
          <div className="explore-grid">
            {visiblePackages.map((item) => (
              <article key={item.id} className="explore-card">
                <div
                  className={`explore-card-thumb ${item.color || ""}`}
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

                <div className="explore-card-body">
                  <div className="explore-card-top-row">
                    <p className="user-rec-title">{item.name}</p>
                    <span className="explore-card-price">
                      ₹{Number(item.original_price || 0).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <p className="user-rec-place">
                    <IconMapPin size={13} /> {item.destinations}
                  </p>

                  <div className="user-rec-rating-row">
                    <StarRating rating={item.rating} />
                    <span className="user-rec-rating-text">
                      {item.rating} ({item.reviews})
                    </span>
                    <span className="explore-dot-sep">&bull;</span>
                    <span className="explore-card-duration">
                      <IconClock size={13} /> {item.duration} Days
                    </span>
                  </div>

                  <p className="explore-card-desc">{item.description}</p>

                  <div className="explore-card-actions">
                    <button className="user-btn user-btn-outline" onClick={() => setDetailsPkg(item)}>
                      View Details
                    </button>
                    <button className="user-btn user-btn-primary" onClick={() => setBookingPkg(item)}>
                      Book Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* ---------------- Details Modal ---------------- */}
      {detailsPkg && (
        <div className="explore-modal-overlay" onClick={() => setDetailsPkg(null)}>
          <div className="explore-modal-card explore-details-modal" onClick={(e) => e.stopPropagation()}>
            <button className="explore-modal-close" onClick={() => setDetailsPkg(null)} aria-label="Close">
              <IconX size={20} />
            </button>

            <div className="explore-modal-hero">
              <img src={detailsPkg.image} alt={detailsPkg.name} />
              <div className="explore-modal-hero-overlay" />
              <div className="explore-modal-hero-text">
                <span className="user-rec-tag">{detailsPkg.category}</span>
                <h2>{detailsPkg.name}</h2>
              </div>
              <button
                className={`user-save-btn explore-modal-fav ${saved.has(detailsPkg.id) ? "user-save-btn-active" : ""}`}
                onClick={() => toggleSave(detailsPkg.id)}
                aria-label="Save trip"
              >
                {saved.has(detailsPkg.id) ? <IconHeartFilled size={18} /> : <IconHeart size={18} />}
              </button>
            </div>

            <div className="explore-modal-body">
              <div className="explore-modal-info-grid">
                <div className="explore-modal-info-item">
                  <span className="explore-info-label">Destinations</span>
                  <span className="explore-info-value">{detailsPkg.destinations}</span>
                </div>
                <div className="explore-modal-info-item">
                  <span className="explore-info-label">Hotel</span>
                  <span className="explore-info-value">{detailsPkg.hotel || "Premium partner stay"}</span>
                </div>
                <div className="explore-modal-info-item">
                  <span className="explore-info-label">Duration</span>
                  <span className="explore-info-value">{detailsPkg.duration} Days</span>
                </div>
                <div className="explore-modal-info-item">
                  <span className="explore-info-label">Nights</span>
                  <span className="explore-info-value">{Math.max((detailsPkg.duration || 1) - 1, 0)}</span>
                </div>
                <div className="explore-modal-info-item">
                  <span className="explore-info-label">Rating</span>
                  <span className="explore-info-value">
                    <StarRating rating={detailsPkg.rating} /> {detailsPkg.rating} ({detailsPkg.reviews})
                  </span>
                </div>
                <div className="explore-modal-info-item">
                  <span className="explore-info-label">Price</span>
                  <span className="explore-info-value explore-price-highlight">
                    ₹{Number(detailsPkg.original_price || 0).toLocaleString("en-IN")} / person
                  </span>
                </div>
              </div>

              <p className="explore-modal-desc">{detailsPkg.description}</p>

              <div className="explore-modal-section">
                <h4>Includes</h4>
                <ul className="explore-modal-list">
                  {(detailsPkg.includes || ["Accommodation", "Breakfast", "Airport Transfers", "Sightseeing"]).map(
                    (inc, i) => (
                      <li key={i}>
                        <IconCircleCheck size={16} /> {inc}
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div className="explore-modal-section">
                <h4>Highlights</h4>
                <ul className="explore-modal-list">
                  {(detailsPkg.highlights || ["Scenic views", "Guided local tours", "Handpicked stays"]).map(
                    (hl, i) => (
                      <li key={i}>
                        <IconCircleCheck size={16} /> {hl}
                      </li>
                    )
                  )}
                </ul>
              </div>

              <button
                className="user-btn user-btn-primary explore-btn-full"
                onClick={() => {
                  setBookingPkg(detailsPkg);
                  setDetailsPkg(null);
                }}
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- Booking Modal ---------------- */}
      {bookingPkg && (
        <BookingModal pkg={bookingPkg} onClose={() => setBookingPkg(null)} />
      )}
    </div>
  );
}

function BookingModal({ pkg, onClose }) {
  const navigate = useNavigate();
  

  const [confirmed, setConfirmed] = useState(false);

  const [travelDate, setTravelDate] = useState("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [specialRequest, setSpecialRequest] = useState("");

  return (
    <div className="explore-modal-overlay" onClick={onClose}>
      <div className="explore-modal-card explore-booking-modal" onClick={(e) => e.stopPropagation()}>
        <button className="explore-modal-close" onClick={onClose} aria-label="Close">
          <IconX size={20} />
        </button>

        {!confirmed ? (
          <>
            <h3 className="explore-booking-title">Confirm Your Booking</h3>
            <p className="explore-booking-sub">You're about to book the following package.</p>

            <div className="explore-booking-summary">
              <img src={pkg.image} alt={pkg.name} />
              <div>
                <p className="explore-booking-pkg-name">{pkg.name}</p>
                <p className="explore-booking-pkg-dest">
                  <IconMapPin size={13} /> {pkg.destinations}
                </p>
                <p className="explore-booking-pkg-price">
                  ₹{Number(pkg.original_price || 0).toLocaleString("en-IN")} / person
                </p>
              </div>
            </div>
            <div className="booking-form">

  <label>Travel Date</label>
  <input
    type="date"
    value={travelDate}
    onChange={(e) => setTravelDate(e.target.value)}
  />

  <div className="booking-row">
  <div className="booking-field">
    <label>Adults</label>
    <input
      type="number"
      min="1"
      value={adults}
      onChange={(e) => setAdults(e.target.value)}
    />
  </div>

  <div className="booking-field">
    <label>Children</label>
    <input
      type="number"
      min="0"
      value={children}
      onChange={(e) => setChildren(e.target.value)}
    />
  </div>
</div>
  <label>Phone Number</label>
<input
  type="tel"
  maxLength={10}
  value={phoneNumber}
  onChange={(e) => {
    const value = e.target.value.replace(/\D/g, "");
    setPhoneNumber(value);
  }}
  placeholder="Enter 10-digit phone number"
/>

  <label>Special Request</label>
  <textarea
    value={specialRequest}
    onChange={(e) => setSpecialRequest(e.target.value)}
    placeholder="Optional"
  />

</div>

            <div className="explore-booking-actions">
  <button className="user-btn user-btn-outline" onClick={onClose}>
    Cancel
  </button>

  <button
    className="user-btn user-btn-primary"
    onClick={async () => {
      if (!travelDate) {
        alert("Please select a travel date");
        return;
      }

      if (!phoneNumber) {
        alert("Please enter your phone number");
        return;
      }

      try {
        const user = JSON.parse(localStorage.getItem("user"));

        const response = await axios.post(
          "http://localhost:4000/bookings",
          {
            user_id: user.id,
            package_id: pkg.id,
            travel_date: travelDate,
            adults: Number(adults),
            children: Number(children),
            phone_number: phoneNumber,
            special_request: specialRequest,
            total_amount:
              Number(pkg.original_price || 0) * Number(adults),
          }
        );

        if (response.data.success) {
          navigate("/payment", {
    state: {
        booking: {
            id: response.data.booking.id,
            package_name: pkg.name,
            travel_date: travelDate,
            adults,
            children,
            total_amount:
                Number(pkg.original_price) * Number(adults),
        },
    },
});
        } else {
          alert("Booking failed");
        }
      } catch (err) {
        console.error(err);
        alert("Booking failed");
      }
    }}
  >
    Confirm Booking
  </button>
</div>
          </>
        ) : (
          <div className="explore-booking-success">
            <IconCircleCheck size={46} className="explore-success-icon" />
            <h3>Booking Confirmed!</h3>
            <p>
              Your trip to <strong>{pkg.destinations}</strong> with <strong>{pkg.name}</strong> has been
              reserved. A confirmation has been sent to your inbox.
            </p>
            <button className="user-btn user-btn-primary" onClick={onClose}>
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}