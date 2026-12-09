
import React, { useEffect, useState } from "react";

import {
    getAllCars,
    addCar,
    updateCar,
    deleteCar
} from "../../services/carService";

function ManageCars() {

    const [cars, setCars] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const emptyForm = {
        brand: "",
        model: "",
        type: "",
        pricePerDay: "",
        registrationNo: "",
        status: "AVAILABLE",
        imageUrl: ""
    };

    const [form, setForm] = useState(emptyForm);

    // Get all cars
    const fetchCars = async () => {
        try {
            const data = await getAllCars();
            setCars(data);
        } catch (error) {
            console.error(error);
            alert("Unable to load cars");
        }
    };

    useEffect(() => {
        fetchCars();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Add or update car
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const carData = {
                ...form,
                pricePerDay: Number(form.pricePerDay)
            };

            if (editId) {
                await updateCar(editId, carData);
                alert("Car updated successfully!");
            } else {
                await addCar(carData);
                alert("Car added successfully!");
            }

            setForm(emptyForm);
            setEditId(null);
            setShowForm(false);

            await fetchCars();

        } catch (error) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Unable to save car"
            );
        }
    };

    // Edit car
    const handleEdit = (car) => {
        setEditId(car.id);

        setForm({
            brand: car.brand || "",
            model: car.model || "",
            type: car.type || "",
            pricePerDay: car.pricePerDay || "",
            registrationNo: car.registrationNo || "",
            status: car.status || "AVAILABLE",
            imageUrl: car.imageUrl || ""
        });

        setShowForm(true);
    };

    // Delete car
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this car?"
        );

        if (!confirmDelete) return;

        try {
            await deleteCar(id);
            alert("Car deleted successfully!");
            await fetchCars();

        } catch (error) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Unable to delete car"
            );
        }
    };

    // Open add form
    const handleAdd = () => {
        setForm(emptyForm);
        setEditId(null);
        setShowForm(true);
    };

    return (
        <div className="min-h-screen bg-[#080d1b] text-white p-6 md:p-8">

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between gap-4 items-center mb-8">

                <div>
                    <h1 className="text-3xl font-bold">
                        Manage Cars
                    </h1>

                    <p className="text-gray-400 mt-2">
                        Add, update and manage your car inventory
                    </p>
                </div>

                <button
                    onClick={handleAdd}
                    className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg"
                >
                    + Add New Car
                </button>

            </div>

            {/* Add/Edit Form */}
            {showForm && (

                <form
                    onSubmit={handleSubmit}
                    className="bg-[#111a30] p-6 rounded-xl mb-8 grid md:grid-cols-2 gap-5"
                >

                    <h2 className="text-xl font-semibold md:col-span-2">
                        {editId ? "Update Car" : "Add New Car"}
                    </h2>

                    <input
                        name="brand"
                        placeholder="Car Brand"
                        value={form.brand}
                        onChange={handleChange}
                        required
                        className="p-3 rounded-lg bg-[#080d1b] border border-gray-700"
                    />

                    <input
                        name="model"
                        placeholder="Car Model"
                        value={form.model}
                        onChange={handleChange}
                        required
                        className="p-3 rounded-lg bg-[#080d1b] border border-gray-700"
                    />

                    <input
                        name="type"
                        placeholder="Car Type"
                        value={form.type}
                        onChange={handleChange}
                        required
                        className="p-3 rounded-lg bg-[#080d1b] border border-gray-700"
                    />

                    <input
                        name="pricePerDay"
                        type="number"
                        min="0.01"
                        step="0.01"
                        placeholder="Price Per Day"
                        value={form.pricePerDay}
                        onChange={handleChange}
                        required
                        className="p-3 rounded-lg bg-[#080d1b] border border-gray-700"
                    />

                    <input
                        name="registrationNo"
                        placeholder="Registration Number"
                        value={form.registrationNo}
                        onChange={handleChange}
                        required
                        className="p-3 rounded-lg bg-[#080d1b] border border-gray-700"
                    />

                    <input
                        name="imageUrl"
                        placeholder="Car Image URL"
                        value={form.imageUrl}
                        onChange={handleChange}
                        className="p-3 rounded-lg bg-[#080d1b] border border-gray-700"
                    />

                    <select
                        name="status"
                        value={form.status}
                        onChange={handleChange}
                        className="p-3 rounded-lg bg-[#080d1b] border border-gray-700"
                    >
                        <option value="AVAILABLE">Available</option>
                        <option value="BOOKED">Booked</option>
                        <option value="MAINTENANCE">Maintenance</option>
                    </select>

                    <div className="md:col-span-2 flex gap-3">

                        <button
                            type="submit"
                            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg"
                        >
                            {editId ? "Update Car" : "Save Car"}
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setShowForm(false);
                                setForm(emptyForm);
                                setEditId(null);
                            }}
                            className="bg-gray-600 hover:bg-gray-700 px-6 py-3 rounded-lg"
                        >
                            Cancel
                        </button>

                    </div>

                </form>
            )}

            {/* Cars Table */}
            <div className="bg-[#111a30] rounded-xl overflow-x-auto">

                <table className="w-full text-left">

                    <thead className="bg-[#172440]">
                        <tr>
                            <th className="p-4">ID</th>
                            <th className="p-4">Car</th>
                            <th className="p-4">Type</th>
                            <th className="p-4">Price / Day</th>
                            <th className="p-4">Registration</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {cars.map((car) => (

                            <tr
                                key={car.id}
                                className="border-t border-gray-700"
                            >

                                <td className="p-4">{car.id}</td>

                                <td className="p-4 font-medium">
                                    {car.brand} {car.model}
                                </td>

                                <td className="p-4">{car.type}</td>

                                <td className="p-4">
                                    ₹{car.pricePerDay}
                                </td>

                                <td className="p-4">
                                    {car.registrationNo}
                                </td>

                                <td className="p-4">
                                    <span className={`px-3 py-1 rounded-full text-sm ${
                                        car.status === "AVAILABLE"
                                            ? "bg-green-500/20 text-green-400"
                                            : car.status === "BOOKED"
                                            ? "bg-yellow-500/20 text-yellow-400"
                                            : "bg-red-500/20 text-red-400"
                                    }`}>
                                        {car.status}
                                    </span>
                                </td>

                                <td className="p-4">
                                    <div className="flex gap-2">

                                        <button
                                            onClick={() => handleEdit(car)}
                                            className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(car.id)}
                                            className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded"
                                        >
                                            Delete
                                        </button>

                                    </div>
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

                {cars.length === 0 && (
                    <p className="text-center p-6 text-gray-400">
                        No cars found.
                    </p>
                )}

            </div>

        </div>
    );
}

export default ManageCars;
