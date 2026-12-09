
import React, { useState } from "react";
import ContactForm from "./ContactForm";

function Contact() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const body = `
Name: ${form.name}
Email: ${form.email}

Message:
${form.message}
        `;

        const mailto = `mailto:support@rentmyride.com?subject=${encodeURIComponent(
            form.subject
        )}&body=${encodeURIComponent(body)}`;

        window.location.href = mailto;
    };

    return (
        <div className="min-h-screen bg-[#030a12] text-white pt-36 px-6 md:px-16 pb-20">

            <div className="max-w-6xl mx-auto">

                <div className="text-center mb-12">

                    <p className="text-[#6b8cff] tracking-widest font-semibold mb-3">
                        GET IN TOUCH
                    </p>

                    <h1 className="text-4xl md:text-5xl font-bold">
                        Contact Us
                    </h1>

                    <p className="text-gray-400 mt-4">
                        Have a question? We would love to hear from you.
                    </p>

                </div>

                <div className="grid md:grid-cols-2 gap-10">

                    {/* Contact information */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8">

                        <h2 className="text-2xl font-semibold mb-6">
                            Get in Touch
                        </h2>

                        <div className="space-y-7">

                            <div>
                                <h3 className="text-[#6b8cff] mb-2">
                                    Email
                                </h3>
                                <a
                                    href="mailto:support@rentmyride.com"
                                    className="text-gray-300 hover:text-white"
                                >
                                    support@rentmyride.com
                                </a>
                            </div>

                            <div>
                                <h3 className="text-[#6b8cff] mb-2">
                                    Phone
                                </h3>
                                <a
                                    href="tel:+919876543210"
                                    className="text-gray-300 hover:text-white"
                                >
                                    +91 9876543210
                                </a>
                            </div>

                            <div>
                                <h3 className="text-[#6b8cff] mb-2">
                                    Working Hours
                                </h3>
                                <p className="text-gray-300">
                                    Monday – Saturday
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* Contact form */}
                    {/* <form
                        onSubmit={handleSubmit}
                        className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-5"
                    >

                        <h2 className="text-2xl font-semibold">
                            Send Us a Message
                        </h2>

                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            className="w-full p-4 rounded-lg bg-[#080d1b] border border-white/10 outline-none focus:border-[#4169e1]"
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            className="w-full p-4 rounded-lg bg-[#080d1b] border border-white/10 outline-none focus:border-[#4169e1]"
                        />

                        <input
                            type="text"
                            name="subject"
                            placeholder="Subject"
                            value={form.subject}
                            onChange={handleChange}
                            required
                            className="w-full p-4 rounded-lg bg-[#080d1b] border border-white/10 outline-none focus:border-[#4169e1]"
                        />

                        <textarea
                            name="message"
                            placeholder="Write your message..."
                            value={form.message}
                            onChange={handleChange}
                            required
                            rows="5"
                            className="w-full p-4 rounded-lg bg-[#080d1b] border border-white/10 outline-none focus:border-[#4169e1]"
                        />

                        <button
                            type="submit"
                            className="w-full bg-[#4169e1] hover:bg-[#3556c4] py-3 rounded-lg font-medium transition"
                        >
                            Send Message
                        </button>

                    </form> */}
                    <ContactForm />

                </div>

            </div>
        </div>
    );
}

export default Contact;
