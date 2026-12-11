
import React from "react";
import { NavLink } from "react-router-dom";

function AdminNavbar() {

    const linkStyle = ({ isActive }) =>
        `transition ${
            isActive
                ? "text-white font-semibold"
                : "text-gray-400 hover:text-white"
        }`;

    return (
        <nav className="bg-[#11131d] border-b border-white/10 px-6 md:px-12 py-5">

            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">

                {/* Logo */}
                <NavLink to="/admin/dashboard" className="text-2xl font-bold">
                    Rent<span className="text-[#4169e1]">MyRide.</span>
                    <span className="text-xs text-gray-400 ml-2">
                        ADMIN
                    </span>
                </NavLink>

                {/* Navigation Links */}
                <div className="flex flex-wrap items-center gap-6 text-sm">

                    {/* <NavLink
                        to="/admin/dashboard"
                        className={linkStyle}
                    >
                        Dashboard
                    </NavLink> */}

                    <NavLink
                        to="/admin/bookings"
                        className={linkStyle}
                    >
                        Bookings
                    </NavLink>

                    <NavLink
                        to="/admin/cars"
                        className={linkStyle}
                    >
                        Manage Cars
                    </NavLink>

                    <NavLink
                        to="/admin/customers"
                        className={linkStyle}
                    >
                        Customers
                    </NavLink>

                </div>

            </div>

        </nav>
    );
}

export default AdminNavbar;
