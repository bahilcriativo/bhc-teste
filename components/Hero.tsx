
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="no-border min-h-[80vh] flex flex-col justify-end px-6 lg:px-10 pb-20">
      <div className="max-w-[1800px] mx-auto w-full">
        <h1 className="text-[12vw] pentagram-heading mb-10">
          Design é <br />
          <span className="text-white/20">Estratégia</span>.
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-end">
          <p className="text-xl lg:text-2xl text-gray-400 max-w-xl leading-tight">
            Bahil Criativo é uma consultoria independente de design e tecnologia. 
            Criamos identidades, produtos e experiências que definem o futuro dos negócios.
          </p>
          <div className="flex md:justify-end">
            <a href="#work" className="text-sm font-bold uppercase tracking-[0.2em] border-b-2 border-white pb-2 hover:text-gray-400 hover:border-gray-400 transition-all">
              Explore o Portfolio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
