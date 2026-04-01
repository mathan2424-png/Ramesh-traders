import React, { useState, useEffect, useRef } from 'react';

const Counter = ({ target, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = parseInt(target);
    if (start === end) {
      setCount(end);
      return;
    }

    let timer = setInterval(() => {
      start += Math.ceil(end / (duration / 16));
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, target, duration]);

  return <span ref={counterRef}>{count}{suffix}</span>;
};

const Stats = () => {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-premium-row">
          <div className="stat-card">
            <div className="stat-icon-wrapper"><i className="fas fa-history"></i></div>
            <div className="stat-content">
              <div className="stat-number-premium"><Counter target="100" suffix="+" /></div>
              <div className="stat-label-premium">Years of Trust</div>
            </div>
            <div className="stat-card-glow"></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper"><i className="fas fa-users"></i></div>
            <div className="stat-content">
              <div className="stat-number-premium"><Counter target="10" suffix="K+" /></div>
              <div className="stat-label-premium">Happy Clients</div>
            </div>
            <div className="stat-card-glow"></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper"><i className="fas fa-headset"></i></div>
            <div className="stat-content">
              <div className="stat-number-premium"><Counter target="24" suffix="/7" /></div>
              <div className="stat-label-premium">Priority Support</div>
            </div>
            <div className="stat-card-glow"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
