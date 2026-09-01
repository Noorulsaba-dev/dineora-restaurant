import React, { useState } from 'react'
import './Contact.css'

const Contact = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    return (
        <div className="main-contact">
            <h1 className="contact-heading">Contact Us</h1>
            <div className='contact-container'>
                <div className="address-text">
                    <h2>📍 Address</h2>
                    <p>123 Food Street,</p>
                    <p>Hyderabad, Pakistan</p>
                    <h2>📞 Phone</h2>
                    <p>+92 300 1234567</p>
                    <h2>✉️ Email</h2>
                    <p>hello@restaurant.com</p>
                    <h2>🕐 Opening Hours</h2>
                    <p>Mon - Sun</p>
                    <p>11:00 AM - 11:00 PM</p>
                </div>
                <div className="contact-form">
                    <form>
                        <label>Name:</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder='Enter your name' />
                        <label>Email:</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Enter your email' />
                        <label>Message:</label>
                        <textarea placeholder='Your message...'></textarea>
                        <button className='contact-btn'>Submit</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Contact