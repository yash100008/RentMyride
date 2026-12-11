import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Invoice from "./components/Invoice";
import Home from "./pages/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Cars from "./pages/Cars";
import Booking from "./pages/Booking";
import BookingSuccess from "./pages/BookingSuccess";
import ManageBookings from "./pages/Admin/ManageBookings";
import Dashboard from "./pages/Admin/Dashboard";
import ManageCustomers from "./pages/Admin/ManageCustomer";
import ManageCars from "./pages/Admin/ManageCars";
import Navbar from "./components/Navbar";
import Contact from "./pages/Contact";
import About from "./pages/About";

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>

            <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/book/:id" element={<Booking />} />
        <Route path="/booking-success" element={<BookingSuccess />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/cars" element={<ManageCars />} />
<Route path="/admin/customers" element={<ManageCustomers />} />
         <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
        <Route path="/admin/bookings" element={<ManageBookings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
