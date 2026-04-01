import React, { useState, useEffect } from 'react';

const BannerCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    {
      badge: "Mobile First",
      title: "Order, Manage & Track",
      subtitle: "Everything from your smartphone",
      description: "Place bulk orders, manage inventory, and track deliveries - all from one powerful mobile platform. Experience wholesale trading like never before.",
      image: "/assets/img/carousel/carousel-1.png",
      primaryBtn: "Get Mobile App",
      secondaryBtn: "Learn More"
    },
    {
      badge: "Smart Solutions",
      title: "Precision & Efficiency",
      subtitle: "Modern wholesale business solutions",
      description: "Streamline your operations with intelligent inventory management, automated ordering, and real-time analytics. Work smarter, not harder.",
      image: "/assets/img/carousel/carousel-2.png",
      primaryBtn: "Get Started",
      secondaryBtn: "Contact Us"
    },
    {
      badge: "Since 1923",
      title: "Trusted Partnership",
      subtitle: "Building lasting relationships for generations",
      description: "Join thousands of businesses who trust Ramesh Trader for their wholesale needs. Quality products, reliable service, and partnerships that last generations.",
      image: "/assets/img/carousel/slide4.jpg",
      primaryBtn: "Partner With Us",
      secondaryBtn: "See Reviews"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="banner-carousel-section">
      <div className="banner-carousel-container">
        <div className="banner-carousel-wrapper">
          {slides.map((slide, index) => (
            <div 
              key={index}
              className={`banner-slide ${index === currentIndex ? 'active' : ''}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="banner-overlay"></div>
              <div className="container">
                <div className="banner-content-left">
                  <div className="banner-badge">{slide.badge}</div>
                  <h2 className="banner-main-title">{slide.title}</h2>
                  <h3 className="banner-subtitle">{slide.subtitle}</h3>
                  <p className="banner-description">{slide.description}</p>
                  
                  <div className="banner-actions">
                    <a href="#" className="banner-btn primary">{slide.primaryBtn}</a>
                    <a href="/#contact" className="banner-btn secondary">{slide.secondaryBtn}</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="carousel-dots">
          {slides.map((_, index) => (
            <span 
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BannerCarousel;
