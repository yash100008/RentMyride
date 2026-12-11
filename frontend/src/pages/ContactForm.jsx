import React, { useRef, useState } from 'react'
import emailjs from '@emailjs/browser';

const ContactForm = () => {
    const form = useRef();

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [message, setMessage] = useState("")
    const [status, setStatus] = useState({ type: '', message: '' })

    const sendEmail = (e) => {
        e.preventDefault();

        const templateParams = {
            from_name: name,
            from_email: email,
            message: message,
            to_email: "spartana7261@gmail.com",
            to_name: "Yash",
        }

        const serviceId = "service_7hrmhkc"
        const templateId = "template_vpfpi9d"
        const publicKey = "8_hMRytu24g5d0vd6"

        emailjs
            .send(serviceId, templateId, templateParams, {
                publicKey: publicKey,
            })
            .then(
                () => {
                    setStatus({
                        type: 'success',
                        message: 'Email sent successfully! Thank you for contacting me.',
                    });
                    setName('');
                    setEmail('');
                    setMessage('');
                    if (form.current) {
                        form.current.reset();
                    }
                },
                (error) => {
                    setStatus({
                        type: 'error',
                        message: 'Something went wrong. Please try again later.',
                    });
                    console.log('FAILED...', error.text);
                },
            );
    };

    return (
        <div>
            {status.message && (
                <div
                    className={`mb-4 rounded-lg border px-4 py-3 ${status.type === 'success'
                        ? 'border-green-500 bg-green-500/10 text-green-300'
                        : 'border-red-500 bg-red-500/10 text-red-300'
                        }`}
                >
                    {status.message}
                </div>
            )}

            <form ref={form} className='space-y-6' onSubmit={sendEmail}>
                <div>
                    <label htmlFor="name" className='block text-gray-300 mb-2'>Your Name</label>
                    <input
                        className='w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none'
                        type='text'
                        name='from_name'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="email" className='block text-gray-300 mb-2'>Email Address</label>
                    <input
                        className='w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none'
                        type='email'
                        name='from_email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="message" className='block text-gray-300 mb-2'>Your Message</label>
                    <textarea
                        className='w-full h-40 bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none'
                        type='text'
                        name='message'
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    />
                </div>

                <button type='submit' className='w-full px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300 cursor-pointer'>
                    Send
                </button>
            </form>
        </div>
    )
}

export default ContactForm