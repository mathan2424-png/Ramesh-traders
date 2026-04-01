import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, PlusCircle } from 'lucide-react';

const Testimonials = () => {
  const trackRef = useRef(null);

  const allTestimonials = [
    { text: "We've worked with Ramesh Trader for over a decade — reliable service and tech that makes our life easier.", author: "A. Kumar", role: "FMCG Distributor" },
    { text: "The delivery tracking feature alone has transformed how we operate. Highly recommended.", author: "N. Shah", role: "Retail Buyer" },
    { text: "They've brought wholesale into the digital age. Placing orders is now as simple as using an app.", author: "J. Mehta", role: "Store Owner" },
    { text: "Outstanding service quality and their mobile app has revolutionized our ordering process completely.", author: "R. Patel", role: "Wholesale Manager" },
    { text: "Ramesh Trader's efficiency and reliability make them our preferred wholesale partner. Highly professional.", author: "S. Gupta", role: "Business Owner" },
    { text: "The real-time tracking and seamless ordering experience has improved our business operations significantly.", author: "M. Singh", role: "Supply Chain Head" },
    { text: "Exceptional customer service and innovative technology solutions. They truly understand wholesale business.", author: "P. Sharma", role: "Regional Distributor" },
    { text: "Their lineman app has streamlined our field operations beyond expectations. Great technology integration.", author: "K. Joshi", role: "Operations Manager" },
    { text: "A century of trust combined with modern solutions. Perfect partnership for our growing business needs.", author: "D. Verma", role: "Retail Chain Owner" }
  ];

  const handleScroll = (direction) => {
    if (trackRef.current) {
      const scrollAmount = 410; // card width + gap
      trackRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="testimonials" className="testimonials-premium-section">
      <div className="testimonials-bg-decoration">
        <div className="decoration-circle circle-1"></div>
        <div className="decoration-circle circle-2"></div>
      </div>
      
      <div className="container">
        <div className="testimonials-header scroll-reveal text-center">
          <div className="section-badge-premium mx-auto">Testimonials</div>
          <h2 className="section-title-premium mx-auto">Trusted by Businesses<br /><span>Across Generations</span></h2>
          <div className="section-divider mx-auto"></div>
        </div>
        
        <div className="testimonials-marquee-wrapper">
          <div className="testimonials-marquee-container" ref={trackRef}>
            <div className="testimonials-track">
              {/* Double the list for seamless infinite scroll */}
              {[...allTestimonials, ...allTestimonials].map((testimonial, index) => (
                <div key={index} className="testimonial-card-premium">
                  <div className="quote-icon-top"><i className="fas fa-quote-left"></i></div>
                  <p className="testimonial-text-premium">{testimonial.text}</p>
                  <div className="testimonial-footer-premium">
                    <div className="author-avatar"><i className="fas fa-user-circle"></i></div>
                    <div className="author-info-premium">
                      <div className="testimonial-author-premium">{testimonial.author}</div>
                      <div className="testimonial-role-premium">{testimonial.role}</div>
                    </div>
                  </div>
                  <div className="testimonial-card-glow"></div>
                </div>
              ))}
            </div>
          </div>

          <div className="testimonials-controls">
            <button className="control-btn prev" onClick={() => handleScroll('left')}>
              <ChevronLeft size={24} />
            </button>
            <button className="control-btn next" onClick={() => handleScroll('right')}>
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
