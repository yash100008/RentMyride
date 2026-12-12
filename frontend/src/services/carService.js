
import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/cars`;

// Get all available cars
export const getAvailableCars = async () => {
    const response = await axios.get(`${API_URL}/available`);
    return response.data;
};

// Get car by ID
export const getCarById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

// Get all cars (including booked and maintenance)
export const getAllCars = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// Add new car
export const addCar = async (car) => {
    const response = await axios.post(API_URL, car);
    return response.data;
};

// Update car
export const updateCar = async (id, car) => {
    const response = await axios.put(`${API_URL}/${id}`, car);
    return response.data;
};

// Delete car
export const deleteCar = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};
