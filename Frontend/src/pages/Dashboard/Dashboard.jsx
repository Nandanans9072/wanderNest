import React from "react";
import "./Tourismdashboard.css";
import NotificationBell from "./NotificationBell";
import { useNavigate } from "react-router-dom";
import {
  FaTicketAlt,
  FaClock,
  FaTimesCircle,
  FaStar,
  FaMapMarkerAlt,
  FaBoxOpen,
  FaUsers,
  FaRupeeSign
} from "react-icons/fa";

export const MONTHLY_REVENUE = [
  { month: "Jul", revenue: 42000 },
  { month: "Aug", revenue: 38000 },
  { month: "Sep", revenue: 51000 },
  { month: "Oct", revenue: 67000 },
  { month: "Nov", revenue: 89000 },
  { month: "Dec", revenue: 112000 },
  { month: "Jan", revenue: 104000 },
  { month: "Feb", revenue: 96000 },
  { month: "Mar", revenue: 78000 },
  { month: "Apr", revenue: 55000 },
  { month: "May", revenue: 41000 },
  { month: "Jun", revenue: 33000 },
];

function renderStars(n) {
  return "★".repeat(n) + "☆".repeat(5 - n);
}

export default function Dashboard({ places, users, bookings, packages, reviews,
  setReviews, setActive }) {
  const totalRevenue = bookings
    .filter((b) => b.status === "Confirmed")
    .reduce((sum, b) => sum + b.amount, 0);

  const confirmedBookings = bookings.filter((b) => b.status === "Confirmed").length;
  const pendingBookings = bookings.filter((b) => b.status === "Pending").length;
  const cancelledBookings = bookings.filter((b) => b.status === "Cancelled").length;

const navigate = useNavigate();

  const avgRating =
  reviews.length > 0
    ? (
        reviews.reduce((sum, r) => sum + r.rating, 0) /
        reviews.length
      ).toFixed(1)
    : "0.0";



const statCards = [

  {
    label: "Packages",
    value: packages.length,
    sub: "+1 this week",
    icon: <FaBoxOpen />,
    tone: "sky",
  },
  {
    label: "Total Users",
    value: users.length,
    sub: "+3 this week",
    icon: <FaUsers />,
    tone: "gold",
  },
  {
    label: "Revenue",
    value: `₹${totalRevenue.toLocaleString("en-IN")}`,
    sub: "+18% this month",
    icon: <FaRupeeSign />,
    tone: "pink",
  },
  {
    label: "Overall Rating",
    value: avgRating,
    sub: `${reviews.length} reviews`,
    icon: <FaStar />,
    tone: "mint",
  },
];

  return (
    <main className="page dashboard-page">
      <section className="hero-card">
        <div className="hero-text">
          <p className="hero-kicker"> Good morning, Admin</p>
          <h1>Welcome back to Kerala Tourism</h1>
          <p>Here&apos;s what&apos;s happening today across your listings.</p>
        </div>
        <div className="hero-illustration">
          <div className="hero-circle" />
          <div className="hero-icon">🏞️</div>
        </div>
      </section>

      <section className="stats-grid">
        {statCards.map((card) => (
          <div key={card.label} className={`stat-card stat-${card.tone}`}>
            <div className="stat-card-header">
              <span className="stat-card-label">{card.label}</span>
              <span className="stat-card-icon">{card.icon}</span>
            </div>
            <div className="stat-card-value">{card.value}</div>
            <div className="stat-card-sub">{card.sub}</div>
          </div>
        ))}
      </section>

      <section className="middle-grid">
        <div className="card revenue-card">
          <div className="card-head">
            <h2 className="card-title">Revenue overview</h2>
            <span className="card-link">Last 12 months</span>
          </div>

          <div className="revenue-chart">
            <svg className="revenue-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
              {MONTHLY_REVENUE.map((d, i) => {
                const maxRev = 120000;
                const height = (d.revenue / maxRev) * 100;
                const x = (i / (MONTHLY_REVENUE.length - 1)) * 90;
                return (
                  <rect
                    key={d.month}
                    x={`${x}%`}
                    y={`${100 - height}%`}
                    width="5%"
                    height={`${height}%`}
                    rx="1.5"
                    fill={i < 6 ? "#24a0ae" : "#98d4e0"}
                    opacity={i < 5 ? 0.65 + i * 0.07 : 1}
                  />
                );
              })}
            </svg>

            <div className="revenue-months">
              {MONTHLY_REVENUE.map((d) => (
                <span key={d.month} className="revenue-month-label">
                  {d.month}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="card quick-stats-card">
          <div className="card-head">
            <h2 className="card-title">Quick stats</h2>
          </div>

<div className="quick-stat-item">
  <div className="qs-icon mint">
    <FaTicketAlt />
  </div>

  <div className="qs-text">
    <div className="qs-title">Confirmed bookings</div>
    <div className="qs-sub">This month</div>
  </div>

  <div className="qs-value">{confirmedBookings}</div>
</div>

<div className="quick-stat-item">
  <div className="qs-icon gold">
    <FaClock />
  </div>

  <div className="qs-text">
    <div className="qs-title">Pending bookings</div>
    <div className="qs-sub">Needs review</div>
  </div>

  <div className="qs-value">{pendingBookings}</div>
</div>

<div className="quick-stat-item">
  <div className="qs-icon pink">
    <FaTimesCircle />
  </div>

  <div className="qs-text">
    <div className="qs-title">Cancelled</div>
    <div className="qs-sub">This month</div>
  </div>

  <div className="qs-value">{cancelledBookings}</div>
</div>

<div className="quick-stat-item">
  <div className="qs-icon sky">
    <FaStar />
  </div>

  <div className="qs-text">
    <div className="qs-title">Avg. rating</div>
    <div className="qs-sub">Across all packages</div>
  </div>

  <div className="qs-value">4.6</div>
</div>
        </div>
      </section>

<section className="dashboard-tables-grid">
  {/* Recent Packages */}
  <div className="card">
    <div className="card-head">
      <h2 className="card-title">Recent Packages</h2>
<span
  className="card-links"
  onClick={() => setActive("packages")}
>
  View all
</span>
    </div>

    <table className="projects-table dark-table package-table">
      <thead>
        <tr>
          <th>Package</th>
          <th>Days</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {packages.slice(0, 5).map((pkg) => (
          <tr key={pkg.id}>
            <td>
              <div className="table-item">
                <img
                  className="package-thumb"
                  src={pkg.image}
                  alt={pkg.name}
                />
                <span className="table-text">{pkg.name}</span>
              </div>
            </td>

            <td className="table-center">
              {pkg.duration} days
            </td>

            <td className="table-right">
              <span className="badge badge--active">
                Active
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  {/* Recent Reviews */}
  <div className="card">
    <div className="card-head">
      <h2 className="card-title">Recent Reviews</h2>
      <span className="card-link">
        {reviews.length} reviews
      </span>
    </div>

    <table className="projects-table review-table">
      <thead>
        <tr>
          <th>User</th>
          <th>Rating</th>
          <th>Comment</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {reviews.slice(0, 5).map((r) => (
          <tr key={r.id}>
            <td>{r.user}</td>

            <td>
              <span className="review-stars">
                {"★".repeat(r.rating)}
              </span>
            </td>

            <td className="review-comment">
              {r.comment}
            </td>

            <td>
              <button
                className="btn btn--danger btn-sm"
                onClick={() =>
                  setReviews((prev) =>
                    prev.filter((x) => x.id !== r.id)
                  )
                }
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</section>
      
    </main>
  );
}