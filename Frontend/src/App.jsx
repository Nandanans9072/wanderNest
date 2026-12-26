import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landingpage/Landing";
import Login from "./pages/Login/Login";
import Forgot from "./pages/Login/ForgotPassword";
import OtpVerify from "./pages/Login/OTPVerify";
import NewPassword from "./pages/Login/NewPassword";
import Signup from "./pages/Signup/Signup";
import TourismDashboard from "./pages/Dashboard/Tourismdashboard";
import Settings from "./pages/Dashboard/Settings";
import UserDashboard from "./pages/userdashboard/Userdash";
import Explore from "./pages/userdashboard/Explore";
import Payment from "./pages/userdashboard/Payment";
import Bookings from "./pages/userdashboard/Bookings";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot" element={<Forgot />} />
        <Route path="/otp-verify" element={<OtpVerify />} />
        <Route path="/new-password" element={<NewPassword />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<TourismDashboard />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/userdashboard" element={<UserDashboard />} />
        <Route path="/userdash" element={<UserDashboard />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/bookings" element={<Bookings />} />
      </Routes>
    </Router>
  );
}
