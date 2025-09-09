import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
import './Menu.css'

const Menu = () => {
  const component = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.menu-item', {
        scrollTrigger: {
          trigger: '.menu',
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
    <section id="menu" className="menu" ref={component}>
      <h2>Notre Menu</h2>
      <div className="menu-items">
        <div className="menu-item">
          <img src="/placeholder-image/sour-moha-5t2SP3vQz28-unsplash.jpg" alt="Lham Lahlou" />
          <h3>Lham Lahlou</h3>
          <p>Plat sucré-salé avec de la viande et des fruits secs.</p>
        </div>
        <div className="menu-item">
          <img src="/placeholder-image/louis-hansel-k2ZCm7LCj8E-unsplash.jpg" alt="Couscous Royal" />
          <h3>Couscous Royal</h3>
          <p>Couscous algérien avec poulet et agneau.</p>
        </div>
        <div className="menu-item">
          <img src="/placeholder-image/william-f-santos-fK_HVGbF84A-unsplash.jpg" alt="Chorba" />
          <h3>Chorba</h3>
          <p>Soupe traditionnelle algérienne à base de frik et de légumes.</p>
        </div>
        <div className="menu-item">
          <img src="/placeholder-image/aziz-acharki-WxgXExYyV30-unsplash.jpg" alt="Tajine el Hout" />
          <h3>Tajine el Hout</h3>
          <p>Tajine de poisson à la chermoula.</p>
        </div>
      </div>
    </section>
  )
}

export default Menu
