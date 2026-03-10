
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 px-6 lg:px-10 bg-white text-black">
      <div className="max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400 mb-10">Capabilities</h2>
            <h3 className="text-5xl font-black pentagram-heading">Como ajudamos <br/> seu negócio.</h3>
          </div>
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {SERVICES.map((service) => (
                <div key={service.id} className="border-t border-black/10 pt-8">
                  <h4 className="text-2xl font-black uppercase mb-4 tracking-tighter">{service.title}</h4>
                  <p className="text-gray-600 leading-relaxed max-w-sm">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
