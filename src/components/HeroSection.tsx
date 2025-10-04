import React, { useEffect, useRef } from 'react';

const HeroSection: React.FC = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const scrollCtaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animácia textu
    if (headingRef.current) {
      const text = headingRef.current.textContent || '';
      headingRef.current.innerHTML = text
        .split('')
        .map(letter => `<span class="letter">${letter === ' ' ? '&nbsp;' : letter}</span>`)
        .join('');
    }

    const timer = setTimeout(() => {
      if (headingRef.current) {
        const letters = headingRef.current.querySelectorAll('.letter');
        // Diagnostický log pro validaci nepouzitých parametrů
        console.log('DEBUG: Letters count:', letters.length);
        console.log('DEBUG: Testing unused parameter - letter variable is not used in forEach');

        letters.forEach((letter, i) => {
          // Diagnostický log pro kontrolu hodnot
          console.log('DEBUG: Letter element:', letter, 'Index:', i);
          setTimeout(() => {
            headingRef.current?.classList.add('visible');
          }, i * 30);
        });
      }

      if (subtitleRef.current) {
        subtitleRef.current.classList.add('visible');
      }

      if (scrollCtaRef.current) {
        scrollCtaRef.current.classList.add('visible');
      }
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section 
      id="hero-section" 
      className="scroll-section flex-col text-center p-4"
    >
      <div className="relative z-10">
        <h1 
          ref={headingRef}
          className="kinetic-heading text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight preserve-3d"
        >
          Toto nie je webová stránka.
        </h1>
        <h2 
          ref={subtitleRef}
          className="subtitle mt-6 text-xl md:text-2xl lg:text-3xl text-slate-300 max-w-3xl mx-auto"
        >
          Toto je Váš iPhone moment pre web.
        </h2>
      </div>
      <div 
        ref={scrollCtaRef}
        className="scroll-cta"
      />
    </section>
  );
};

export default HeroSection;