import React from 'react';

const Services = () => {
  const services = [
    {
      icon: "fa-mobile-alt",
      title: "Wholesale App",
      description: "The Wholesaler app provides 24/7 access to our extensive inventory, competitive pricing, and a smooth checkout process. You can manage multiple store locations, track past orders, and receive real-time notifications about new arrivals or limited-time offers."
    },
    {
      icon: "fa-sync-alt",
      title: "Quick Reordering & History Access",
      description: "Save time by repeating regular purchases with just a tap."
    },
    {
      icon: "fa-wrench",
      title: "Field Operations with Lineman App",
      description: "Linemen handle stock checks, delivery updates, and service requests — all synced in real time."
    },
    {
      icon: "fa-map-marker-alt",
      title: "On-Time Delivery with Live Tracking",
      description: "Track every shipment from dispatch to doorstep via our Delivery App with real-time location updates."
    },
    {
      icon: "fa-compass",
      title: "Smart Route Optimization",
      description: "Ensure faster bulk deliveries using intelligent route planning — saving time and fuel."
    },
    {
      icon: "fa-comments",
      title: "End-to-End Support",
      description: "From placing orders to final delivery, our support team and apps are with you every step of the way."
    }
  ];

  return (
    <section id="services" className="services-spec-section">
      <div className="services-container-flex">
        {/* Left Specification Header - Now only Image */}
        <div className="services-spec-header-image scroll-reveal">
        </div>

        {/* Right Cards Section */}
        <div className="services-spec-grid">
          {services.map((service, index) => (
            <div key={index} className="spec-card scroll-reveal">
              <div className="spec-card-header">
                <div className="spec-icon-box"><i className={`fas ${service.icon}`}></i></div>
                <div className="spec-card-title-box">
                  <span className="spec-card-number">0{index + 1}</span>
                  <h3 className="spec-card-title">{service.title}</h3>
                </div>
              </div>
              <div className="spec-divider"></div>
              <div className="spec-card-content">
                <ul className="spec-bullet-list">
                    <li>{service.description}</li>
                    {/* Adding a generic second bullet point for visual parity with the image style */}
                    <li>Fully integrated with our {service.title.includes('App') ? 'Main Platform' : 'Mobile Ecosystem'}.</li>
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
