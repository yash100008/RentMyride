
import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api`;

export const getAllBookings = async () => {
    const response = await axios.get(`${API_URL}/bookings`);
    return response.data;
};

export const updateBookingStatus = async (id, status) => {
    const response = await axios.put(
        `${API_URL}/bookings/${id}/status`,
        null,
        {
            params: { status }
        }
    );

    return response.data;
};

export const updatePaymentStatus = async (
    id,
    paymentStatus,
    paymentMethod
) => {
    const response = await axios.put(
        `${API_URL}/bookings/${id}/payment`,
        null,
        {
            params: {
                paymentStatus,
                paymentMethod
            }
        }
    );

    return response.data;
};

// Get all cars
export const getAllCars = async () => {
    const response = await axios.get(`${API_URL}/cars`);
    return response.data;
};

// Get all customers
export const getAllCustomers = async () => {
    const response = await axios.get(`${API_URL}/customers`);
    return response.data;
};
