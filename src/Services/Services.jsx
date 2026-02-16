import React from "react";
import "./Services.css";

const servicesData = [
  { title: "Web Development", className: "web" },
  { title: "Mobile App Development", className: "mobile" },
  { title: "Cloud & DevOps", className: "cloud" },
  { title: "UI / UX Design", className: "uiux" },
  { title: "Software Testing", className: "testing" },
  { title: "IT Consulting", className: "consulting" },
];

const Services = () => {
  return (
    <section className="services">
      <h2>Our Services</h2>

      <div className="service-grid">
        {servicesData.map((service, index) => (
          <div key={index} className={`service-card ${service.className}`}>
            <div className="overlay">
              <h3>{service.title}</h3>
            </div>
          </div>
        ))}
      </div>

      <section className="contact-hero" style={{ backgroundColor: "white" }}>
        <div className="contact-left">
          <h3>Check this out!</h3>
          <h1>Technics We Use</h1>
          <p>
            Our team will use the methods which ever is appropriate for the customer requirement.
          </p>



          <button className="submit-btn">Discover More </button>
        </div>

        <div className="contact-right">
          <img src="./pro.png" alt="Coding" />
        </div>
      </section>
    </section>
  );
};

export default Services;
