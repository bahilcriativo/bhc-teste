
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 px-6 lg:px-10">
      <div className="max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <h2 className="text-[8vw] pentagram-heading mb-16 leading-none">
              Independente por <span className="text-white/30">Design</span>.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <p className="text-xl text-gray-400 leading-snug">
                Nossa estrutura é única. Somos uma agência onde os criativos são os donos do negócio, garantindo que cada projeto receba atenção absoluta de quem realmente entende de design.
              </p>
              <p className="text-xl text-gray-400 leading-snug">
                Não seguimos tendências passageiras. Criamos sistemas visuais duradouros que resistem ao tempo e elevam o valor percebido de marcas globais.
              </p>
            </div>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-end items-end">
            <div className="text-right">
              <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Fundado em</div>
              <div className="text-6xl font-black pentagram-heading">2024</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
