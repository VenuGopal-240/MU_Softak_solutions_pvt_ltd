import React, { useState } from "react";
import "./Contact.css";
import {
    Phone,
    LocationOn,
    Email,
    AccessTime,
} from "@mui/icons-material";
const Contact = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        alert("Form Submitted Successfully!");
        setFormData({
            name: "",
            email: "",
            phone: "",
            message: ""
        });
    };

    return (
        // <div className="contact-page">

        //     <h1 className="hovers">Contact Us</h1>

        //     <form className="contact-form" onSubmit={handleSubmit}>

        //         <input
        //             type="text"
        //             name="name"
        //             placeholder="Full Name"
        //             value={formData.name}
        //             onChange={handleChange}
        //             required
        //         />

        //         <input
        //             type="email"
        //             name="email"
        //             placeholder="Email Address"
        //             value={formData.email}
        //             onChange={handleChange}
        //             required
        //         />

        //         <input
        //             type="tel"
        //             name="phone"
        //             placeholder="Phone Number"
        //             value={formData.phone}
        //             onChange={handleChange}
        //             required
        //         />

        //         <textarea
        //             name="message"
        //             placeholder="Your Message"
        //             rows="5"
        //             value={formData.message}
        //             onChange={handleChange}
        //             required
        //         />

        //         <button type="submit">Submit</button>

        //     </form>

        // </div>
        <section className="contact-section">
            <h1 className="contact-heading">Always Here To Help</h1>

            <div className="contact-container">
                <div className="contact-form">
                    <h2>Fill In The Form For Speedy Appointment</h2>

                    <input type="text" placeholder="Name" />
                    <input type="email" placeholder="Email" />
                    <input type="text" placeholder="Subject" />
                    <textarea placeholder="Message" rows="5"></textarea>

                    <button>Send Message</button>
                </div>

                <div className="contact-info">
                    <div className="info-card">
                        <Phone className="info-icon" />
                        <h3>Contact Us</h3>
                        <p>040276126</p>
                    </div>

                    <div className="info-card">
                        <LocationOn className="info-icon" />
                        <h3>Main Branch</h3>
                        <p>
                            2 Floor, Uptown Cyberabad Building, 100 ft Road, Madhapur, Hyderabad.
                        </p>
                    </div>

                    <div className="info-card">
                        <Email className="info-icon" />
                        <h3>Email</h3>
                        <p> hrmanager@musoftware.co.in</p>
                        <p>www.musoftaksolutions.co.in</p>
                    </div>

                    <div className="info-card">
                        <AccessTime className="info-icon" />
                        <h3>Working Hours</h3>
                        <p>Mon To Fri : 09:00am – 6:00pm</p>
                    </div>
                </div>
            </div>
        </section>

    );
};

export default Contact;
