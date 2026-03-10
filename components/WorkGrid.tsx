
import React from 'react';
import { PROJECTS } from '../constants';

const WorkGrid: React.FC = () => {
  return (
    <section id="work" className="py-20 px-6 lg:px-10">
      <div className="max-w-[1800px] mx-auto">
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-gray-500">Selected Work</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-20">
          {PROJECTS.map((project, idx) => (
            <div key={project.id} className={`work-card group cursor-pointer ${idx % 2 !== 0 ? 'md:mt-32' : ''}`}>
              <div className="work-image-container aspect-[4/5] mb-6">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="work-image w-full h-full object-cover grayscale group-hover:grayscale-0"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-3xl font-black pentagram-heading mb-1">{project.title}</h3>
                  <p className="text-xs uppercase tracking-widest text-gray-500">{project.category}</p>
                </div>
                <span className="text-2xl font-light">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkGrid;
