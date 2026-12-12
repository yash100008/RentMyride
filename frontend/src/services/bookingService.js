import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/bookings`;

export const downloadInvoice = async (bookingId) => {
    const response = await axios.get(
        `${API_URL}/${bookingId}/invoice`,
        {
            responseType: "blob"
        }
    );

    return response.data;
};