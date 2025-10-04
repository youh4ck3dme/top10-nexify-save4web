import React from 'react';
import HolographicCard from './HolographicCard';

const AnatomySection: React.FC = () => {
  const cards = [
    {
      delay: 200,
      content: (
        <>
          <div className="card-speed-bg" />
          <div className="relative text-center flex flex-col justify-center items-center h-full">
            <div className="text-5xl font-bold text-white mb-2">99+</div>
            <h3 className="text-lg font-semibold text-white">RÝCHLOSŤ</h3>
            <p className="text-sm text-slate-400 mt-2">Pocitovo instantné načítanie. Nulové čakanie.</p>
          </div>
        </>
      )
    },
    {
      delay: 400,
      content: (
        <div className="relative text-center flex flex-col justify-center items-center h-full">
          <div className="shield w-20 h-20 rounded-full bg-fuchsia-500/10 border-2 border-fuchsia-500 flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(var(--color-primary),0.4)]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-fuchsia-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white">OFFLINE-FIRST</h3>
          <p className="text-sm text-slate-400 mt-2">Dostupnosť. Vždy a všade.</p>
        </div>
      )
    },
    {
      delay: 600,
      content: (
        <div className="relative text-center flex flex-col justify-center items-center h-full">
          <div className="app-icon w-20 h-20 bg-slate-700 rounded-3xl flex items-center justify-center mb-4 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm3 1a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white">INŠTALOVATEĽNOSŤ</h3>
          <p className="text-sm text-slate-400 mt-2">Jeden klik od vašich zákazníkov.</p>
        </div>
      )
    },
    {
      delay: 800,
      content: (
        <div className="relative text-center flex flex-col justify-center items-center h-full">
          <svg className="w-20 h-20 mb-4" viewBox="0 0 100 100">
            <path 
              className="fingerprint-line" 
              fill="none" 
              stroke="rgba(255,255,255,0.5)" 
              strokeWidth="2" 
              strokeLinecap="round" 
              d="M50 2 C 25 2, 25 35, 50 35 S 75 2, 50 2 M 50 12 C 35 12, 35 35, 50 35 S 65 12, 50 12 M 50 22 C 45 22, 45 35, 50 35 S 55 22, 50 22 M 25 45 C 25 65, 40 75, 50 75 S 75 65, 75 45 M 35 50 C 35 60, 45 68, 50 68 S 65 60, 65 50 M 45 55 C 45 60, 48 62, 50 62 S 55 60, 55 55 M 50 85 C 50 85, 50 98, 50 98 M 40 85 C 40 85, 40 95, 40 95 M 60 85 C 60 85, 60 95, 60 95"
            />
          </svg>
          <h3 className="text-lg font-semibold text-white">BEZPEČNOSŤ</h3>
          <p className="text-sm text-slate-400 mt-2">Dôvera na prvom mieste.</p>
        </div>
      )
    }
  ];

  return (
    <section 
      id="anatomy-section" 
      className="anatomy-section scroll-section flex-col p-4"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl w-full">
        {cards.map((card, index) => (
          <HolographicCard key={index} delay={card.delay}>
            {card.content}
          </HolographicCard>
        ))}
      </div>
    </section>
  );
};

export default AnatomySection;