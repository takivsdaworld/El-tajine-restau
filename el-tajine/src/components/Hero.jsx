import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Hero.css'

const Hero = () => {
  const component = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from('h1', { duration: 0.8, opacity: 0, y: 50, ease: 'power3.out' })
        .from('p', { duration: 0.8, opacity: 0, y: 50, ease: 'power3.out' }, '-=0.6')
        .from('.cta-button', { duration: 0.8, opacity: 0, y: 50, ease: 'power3.out' }, '-=0.6');
    }, component);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" className="hero" ref={component}>
      <div className="hero-content">
        <h1>Découvrez la richesse de la cuisine algérienne</h1>
        <p>Une expérience culinaire authentique qui éveille les sens.</p>
        <a href="#menu" className="cta-button">Voir le Menu</a>
      </div>
    </section>
  )
}

export default Hero