import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
import './Team.css'

const Team = () => {
  const component = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.team-member', {
        scrollTrigger: {
          trigger: '.team',
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        duration: 0.8,
        opacity: 0,
        y: 100,
        stagger: 0.2,
        ease: 'power3.out'
      });
    }, component);
    return () => ctx.revert();
  }, []);

  return (
    <section id="team" className="team" ref={component}>
      <h2>Notre Équipe</h2>
      <div className="team-members">
        <div className="team-member">
          <img src="/placeholder-image/mealpro-Zf7j1mmHhsk-unsplash.jpg" alt="Chef 1" />
          <h3>Chef Fatima</h3>
          <p>Chef de Cuisine</p>
        </div>
        <div className="team-member">
          <img src="/placeholder-image/peter-pryharski-fJr7_wQDHaA-unsplash.jpg" alt="Chef 2" />
          <h3>Chef Youssef</h3>
          <p>Sous-Chef</p>
        </div>
        <div className="team-member">
          <img src="/placeholder-image/vitor-monthay-kSx-fOlM7M8-unsplash.jpg" alt="Chef 3" />
          <h3>Chef Sofia</h3>
          <p>Pâtissier</p>
        </div>
      </div>
    </section>
  )
}

export default Team
