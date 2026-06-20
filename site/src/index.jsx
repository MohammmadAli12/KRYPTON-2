import React from 'react';
import { createRoot } from 'react-dom/client';
import BlurText from './components/BlurText';
import ScrollStack, { ScrollStackItem } from './components/ScrollStack';

const ServicesHeading = () => (
  <>
    <BlurText
      text="Everything Your Business Needs to Thrive Digitally"
      animateBy="words"
      direction="top"
      delay={120}
      className="h2"
      style={{ marginBottom: 'var(--space-5)' }}
    />
    <BlurText
      text="From building your first website to transforming complex enterprise workflows — we cover the full digital spectrum."
      animateBy="words"
      direction="bottom"
      delay={80}
    />
  </>
);

const IndustriesHeading = () => (
  <>
    <BlurText
      text="Built for Every Business, Every Sector"
      animateBy="words"
      direction="top"
      delay={120}
      className="h2-white"
    />
    <BlurText
      text="From restaurants to enterprises — we understand the unique digital needs of each industry we serve."
      animateBy="words"
      direction="bottom"
      delay={80}
      className="desc-light"
    />
  </>
);

const industryCards = [
  {
    name: 'Startups',
    tag: 'MVP to Launch',
    svg: <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
  },
  {
    name: 'Small Businesses',
    tag: 'Digital Presence',
    svg: <svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
  },
  {
    name: 'Enterprises',
    tag: 'Scale & Transform',
    svg: <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>
  },
  {
    name: 'Restaurants & Cafes',
    tag: 'Booking & Orders',
    svg: <svg viewBox="0 0 24 24"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>
  },
  {
    name: 'Clinics & Healthcare',
    tag: 'Patient Systems',
    svg: <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
  },
  {
    name: 'Gyms & Fitness',
    tag: 'Membership Apps',
    svg: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
  },
  {
    name: 'Retail & E-Commerce',
    tag: 'Online Stores',
    svg: <svg viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
  },
  {
    name: 'Educational Institutions',
    tag: 'LMS & Portals',
    svg: <svg viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
  }
];

const IndustryCard = ({ card }) => {
  const cardRef = React.useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    el.style.transition = 'none';
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    el.style.transition = 'transform 0.5s ease';
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.3)',
        borderRadius: '24px',
        boxShadow: '0 12px 40px rgba(0,0,0,0.10)',
        padding: '2rem 2.5rem',
        height: '100%',
        boxSizing: 'border-box',
        transition: 'transform 0.5s ease',
        willChange: 'transform',
        cursor: 'pointer'
      }}
    >
      <div style={{
        width: '56px',
        height: '56px',
        background: '#FFF0E5',
        borderRadius: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '2rem'
      }}>
        {React.cloneElement(card.svg, { style: { width: '28px', height: '28px', stroke: '#E07A5F', strokeWidth: '2', fill: 'none' } })}
      </div>
      <div>
        <span style={{ display: 'block', fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem', color: '#1A1A1A' }}>{card.name}</span>
        <span style={{ background: '#FFF0E5', color: '#E07A5F', padding: '4px 12px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{card.tag}</span>
      </div>
    </div>
  );
};

const IndustriesGrid = () => (
  <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 0'
  }}>
    {industryCards.map((card, idx) => (
      <IndustryCard key={idx} card={card} />
    ))}
  </div>
);

// Mount components to their respective containers when the DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const servicesHeadingEl = document.getElementById('react-services-heading');
  if (servicesHeadingEl) {
    const root = createRoot(servicesHeadingEl);
    root.render(<ServicesHeading />);
  }

  const industriesHeadingEl = document.getElementById('react-industries-heading');
  if (industriesHeadingEl) {
    const root = createRoot(industriesHeadingEl);
    root.render(<IndustriesHeading />);
  }

  const industriesGridEl = document.getElementById('react-industries-grid');
  if (industriesGridEl) {
    const root = createRoot(industriesGridEl);
    root.render(<IndustriesGrid />);
  }
});
