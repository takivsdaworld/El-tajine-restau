import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
import './Contact.css'
import { FiMail, FiPhone } from 'react-icons/fi';

const Contact = () => {
  const component = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-content > *', {
        scrollTrigger: {
          trigger: '.contact',
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        duration: 0.8,
        opacity: 0,
        y: 50,
        stagger: 0.2,
        ease: 'power3.out'
      });
    }, component);
    return () => ctx.revert();
  }, []);

  return (
    <footer id="contact" className="contact" ref={component}>
      <div className="contact-content">
        <h2>Contactez Nous</h2>
        <p><FiMail /> Email: contact@eltajine.com</p>
        <p><FiPhone /> Téléphone: 01 23 45 67 89</p>
      </div>
    </footer>
  )
}

export default Contact