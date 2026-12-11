
import React, { useEffect, useState } from "react";
import {
    getAllCustomers,
    addCustomer,
    updateCustomer,
    deleteCustomer
} from "../../services/customerService";

function ManageCustomers() {
    const [customers, setCustomers] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const emptyForm = {
        name: "",
        email: "",
        phone: ""
    };

    const [form, setForm] = useState(emptyForm);

    const fetchCustomers = async () => {
        try {
            const data = await getAllCustomers();
            setCustomers(data);
        } catch (error) {
            console.error(error);
            alert("Unable to load customers");
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editId) {
                await updateCustomer(editId, form);
                alert("Customer updated successfully!");
            } else {
                await addCustomer(form);
                alert("Customer added successfully!");
            }

            setForm(emptyForm);
            setEditId(null);
            setShowForm(false);
            fetchCustomers();

        } catch (error) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Unable to save customer"
            );
        }
    };

    const handleEdit = (customer) => {
        setEditId(customer.id);
        setForm({
            name: customer.name || "",
            email: customer.email || "",
            phone: customer.phone || ""
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this customer?")) {
            return;
        }

        try {
            await deleteCustomer(id);
            alert("Customer deleted successfully!");
            fetchCustomers();
        } catch (error) {
            console.error(error);
            alert("Unable to delete customer");
        }
    };

    return (
        <div className="min-h-screen bg-[#080d1b] text-white p-8">

            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Manage Customers</h1>

                <button
                    onClick={() => {
                        setForm(emptyForm);
                        setEditId(null);
                        setShowForm(!showForm);
                    }}
                    className="bg-blue-600 px-5 py-3 rounded-lg"
                >
                    {showForm ? "Close Form" : "Add Customer"}
                </button>
            </div>

            {showForm && (
                <form
                    onSubmit={handleSubmit}
                    className="bg-[#111a30] p-6 rounded-xl mb-8 grid md:grid-cols-2 gap-4"
                >
                    <input
                        name="name"
                        placeholder="Customer Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="p-3 rounded-lg bg-[#080d1b] border border-gray-700"
                    />

                    <input
                        name="email"
                        type="email"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="p-3 rounded-lg bg-[#080d1b] border border-gray-700"
                    />

                    <input
                        name="phone"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        className="p-3 rounded-lg bg-[#080d1b] border border-gray-700"
                    />

                    <button className="bg-green-600 p-3 rounded-lg md:col-span-2">
                        {editId ? "Update Customer" : "Save Customer"}
                    </button>
                </form>
            )}

            <div className="overflow-x-auto bg-[#111a30] rounded-xl">
                <table className="w-full text-left">
                    <thead className="bg-[#172440]">
                        <tr>
                            <th className="p-4">ID</th>
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Phone</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {customers.map((customer) => (
                            <tr key={customer.id} className="border-t border-gray-700">
                                <td className="p-4">{customer.id}</td>
                                <td className="p-4">{customer.name}</td>
                                <td className="p-4">{customer.email}</td>
                                <td className="p-4">{customer.phone}</td>
                                <td className="p-4 space-x-2">
                                    <button
                                        onClick={() => handleEdit(customer)}
                                        className="bg-blue-600 px-3 py-2 rounded"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(customer.id)}
                                        className="bg-red-600 px-3 py-2 rounded"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {customers.length === 0 && (
                    <p className="text-center p-6 text-gray-400">
                        No customers found.
                    </p>
                )}
            </div>
        </div>
    );
}

export default ManageCustomers;
