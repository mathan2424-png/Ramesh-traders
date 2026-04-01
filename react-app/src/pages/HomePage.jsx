import React, { useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BannerCarousel from '../components/BannerCarousel';
import Legacy from '../components/Legacy';
import Stats from '../components/Stats';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

const HomePage = () => {
    useEffect(() => {
        // Scroll reveal animation logic
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, observerOptions);

        const revealElements = document.querySelectorAll('.scroll-reveal');
        revealElements.forEach(el => observer.observe(el));

        return () => {
            revealElements.forEach(el => observer.unobserve(el));
        };
    }, []);

    return (
        <div className="home-page">
            <Header />
            <main>
                <div id="home">
                    <BannerCarousel />
                </div>
                <Stats />
                <Legacy />
                <Services />
                <Testimonials />
                <Contact />
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;
