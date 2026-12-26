import { useState } from "react";
import "./Booking.css";

const STATUSES = ["All", "Confirmed", "Pending", "Cancelled"];

function getStatusClass(status) {
  const map = {
    Confirmed: "badge--confirmed",
    Pending: "badge--pending",
    Cancelled: "badge--cancelled",
  };
  return map[status] || "";
}

export default function Bookings({ bookings }) {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? bookings : bookings.filter((b) => b.status === filter);

  const totalAmt = filtered.reduce((s, b) => s + b.amount, 0);
  const confirmed = filtered.filter((b) => b.status === "Confirmed").length;
  const pending = filtered.filter((b) => b.status === "Pending").length;
  const cancelled = filtered.filter((b) => b.status === "Cancelled").length;

  return (
    <div className="page">
      <div className="page-title-box-booking">
        <h1 className="page-title">Bookings</h1>
      </div>

      <div className="card">
        <div className="bookings-toolbar">
          <div className="bookings-filters">
            {STATUSES.map((s) => (
              <button
                key={s}
                className={`btn ${s === filter ? "btn--primarys" : "btn--outlines"} bookings-filter-btn`}
                onClick={() => setFilter(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="bookings-summary">
            <div className="sum-item">
              <span className="sum-label">Total</span>
              <span className="sum-value">{filtered.length} bookings</span>
            </div>
            <div className="sum-divider" />
            <div className="sum-item">
              <span className="sum-label">Revenue</span>
              <span className="sum-value">₹{totalAmt.toLocaleString("en-IN")}</span>
            </div>
            <div className="sum-divider" />
            <div className="sum-item">
              <span className="sum-label">Confirmed</span>
              <span className="sum-value sum-confirmed">{confirmed}</span>
            </div>
            <div className="sum-item">
              <span className="sum-label">Pending</span>
              <span className="sum-value sum-pending">{pending}</span>
            </div>
            <div className="sum-item">
              <span className="sum-label">Cancelled</span>
              <span className="sum-value sum-cancelled">{cancelled}</span>
            </div>
          </div>
        </div>

        <table className="tables">
          <thead>
            <tr>
              <th className="th">Booking ID</th>
              <th className="th">User</th>
              <th className="th">Place</th>
              <th className="th">Date</th>
              <th className="th">Amount</th>
              <th className="th">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((b) => (
              <tr key={b.id}>
                <td className="td bookings-id">{b.id}</td>
                <td className="td">{b.user}</td>
                <td className="td">{b.place}</td>
                <td className="td">{b.date}</td>
                <td className="td bookings-amount">₹{b.amount.toLocaleString("en-IN")}</td>
                <td className="td">
                  <span className={`badge ${getStatusClass(b.status)}`}>{b.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}