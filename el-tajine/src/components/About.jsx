import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
import './About.css'

const About = () => {
  const component = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ 
        scrollTrigger: {
          trigger: '.about',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      });

      tl.from('.about-content h2', { opacity: 0, y: 50, duration: 0.8, ease: 'power3.out' })
        .from('.about-content p', { opacity: 0, y: 50, duration: 0.8, ease: 'power3.out', stagger: 0.2 }, '-=0.6')
        .from('.about-image', { opacity: 0, y: 50, duration: 0.8, ease: 'power3.out' }, '-');

    }, component);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="about" ref={component}>
      <div className="about-content">
        <h2>À Propos de Nous</h2>
        <p>
          El Tajine est un restaurant familial qui sert une cuisine algérienne authentique.
          Nous utilisons des recettes traditionnelles et des ingrédients frais pour créer des plats savoureux qui vous transporteront en Algérie.
        </p>
        <p>
          Notre restaurant offre une ambiance chaleureuse et accueillante, parfaite pour un dîner en famille, un repas d'affaires ou une soirée romantique. 
          Venez découvrir les saveurs du Maroc et laissez-vous séduire par notre hospitalité.
        </p>
      </div>
      <div className="about-image">
        <img src="/placeholder-image/louis-hansel-k2ZCm7LCj8E-unsplash.jpg" alt="Restaurant Interior" />
      </div>
    </section>
  )
}

export default About