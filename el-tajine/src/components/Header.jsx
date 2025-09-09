import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Header.css';
import logo from '/logo.png';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { name: 'Accueil', href: '#hero' },
  { name: 'Menu', href: '#menu' },
  { name: 'À propos', href: '#about' },
  { name: 'Réservations', href: '#contact' },
  { name: 'Contact', href: '#contact' },
];

const Header = () => {
  const headerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Navbar entrance animation
    gsap.fromTo(
      headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    // Hover animations for nav links
    navLinks.forEach((link, index) => {
      gsap.to(`.nav-link-${index}`, {
        '--underline-width': '0%',
        duration: 0.3,
        ease: 'power2.out',
        paused: true,
        onReverseComplete: () => gsap.set(`.nav-link-${index}`, { '--underline-width': '0%' })
      }).revert(); // Revert to initial state
    });

    // CTA button hover animation
    gsap.to('.reserve-button', {
      scale: 1.05,
      boxShadow: '0 0 20px rgba(255, 165, 0, 0.6)',
      duration: 0.3,
      ease: 'power2.out',
      paused: true,
    }).revert(); // Revert to initial state

  }, []);

  useEffect(() => {
    // Mobile menu animation
    if (mobileMenuRef.current) {
      if (isOpen) {
        gsap.to(mobileMenuRef.current, { x: '0%', duration: 0.5, ease: 'power3.out' });
      } else {
        gsap.to(mobileMenuRef.current, { x: '100%', duration: 0.5, ease: 'power3.out' });
      }
    }
  }, [isOpen]);

  const handleLinkHover = (index, isHovering) => {
    const target = `.nav-link-${index}`;
    if (isHovering) {
      gsap.to(target, { '--underline-width': '100%', duration: 0.3, ease: 'power2.out' });
    } else {
      gsap.to(target, { '--underline-width': '0%', duration: 0.3, ease: 'power2.out' });
    }
  };

  const handleButtonHover = (isHovering) => {
    const target = '.reserve-button';
    if (isHovering) {
      gsap.to(target, { scale: 1.05, boxShadow: '0 0 20px rgba(255, 165, 0, 0.6)', duration: 0.3, ease: 'power2.out' });
    } else {
      gsap.to(target, { scale: 1, boxShadow: 'none', duration: 0.3, ease: 'power2.out' });
    }
  };

  return (
    <header className="header" ref={headerRef}>
      <div className="logo-container">
        <img src={logo} alt="El Tajine Logo" className="navbar-logo" />
      </div>

      <nav className="nav-desktop">
        <ul className="nav-links">
          {navLinks.map((link, index) => (
            <li key={link.name}>
              <a
                href={link.href}
                className={`nav-link nav-link-${index}`}
                onMouseEnter={() => handleLinkHover(index, true)}
                onMouseLeave={() => handleLinkHover(index, false)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
        <a
            href="#contact"
            className="reserve-button"
            onMouseEnter={() => handleButtonHover(true)}
            onMouseLeave={() => handleButtonHover(false)}
          >
            Réserver une table
          </a>
      </nav>

      <div className="hamburger-menu" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      <div className={`nav-mobile ${isOpen ? 'open' : ''}`} ref={mobileMenuRef}>
        <div className="mobile-menu-header">
          <img src={logo} alt="El Tajine Logo" className="navbar-logo" />
          <FaTimes className="close-icon" onClick={() => setIsOpen(false)} />
        </div>
        <ul className="mobile-nav-links">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} onClick={() => setIsOpen(false)}>
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="reserve-button mobile-reserve-button" onClick={() => setIsOpen(false)}>
              Réserver une table
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
