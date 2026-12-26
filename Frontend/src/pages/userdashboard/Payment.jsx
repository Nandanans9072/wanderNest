import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Payment.css";

export default function Payment() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const booking = state?.booking;

  if (!booking) {
    return (
      <div className="payment-container">
        <h2>No Booking Found</h2>
      </div>
    );
  }

const handlePayment = () => {
  alert(
    "❌ Payment Failed!\n\nYour booking has been reserved for 24 hours.\nYou can complete the payment from your Booking History page."
  );

  navigate("/bookings");
};

  return (
    <div className="payment-container">

      <div className="payment-card">

        <h2>Complete Payment</h2>

        <div className="payment-summary">

          <div className="payment-row">
            <span>Package</span>
            <strong>{booking.package_name}</strong>
          </div>

          <div className="payment-row">
            <span>Travel Date</span>
            <strong>{booking.travel_date}</strong>
          </div>

          <div className="payment-row">
            <span>Adults</span>
            <strong>{booking.adults}</strong>
          </div>

          <div className="payment-row">
            <span>Children</span>
            <strong>{booking.children}</strong>
          </div>

          <div className="payment-row total">
            <span>Total Amount</span>
            <strong>₹{Number(booking.total_amount).toLocaleString("en-IN")}</strong>
          </div>

        </div>
        <div className="payment-alert">
  <strong>Booking Reserved</strong>
  <p>
    Your booking has been reserved for <b>24 hours</b>. Please complete the payment before the deadline to confirm your booking.
  </p>
</div>

        <h3>Select Payment Method</h3>

        <div className="payment-methods">

          <label>
            <input type="radio" name="payment" defaultChecked />
            UPI
          </label>

          <label>
            <input type="radio" name="payment" />
            Debit Card
          </label>

          <label>
            <input type="radio" name="payment" />
            Credit Card
          </label>

          <label>
            <input type="radio" name="payment" />
            Net Banking
          </label>

        </div>

        <button
          className="payment-btn"
          onClick={handlePayment}
        >
          Proceed Payment
        </button>

      </div>

    </div>
  );
}