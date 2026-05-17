import React from 'react';
import { motion } from 'framer-motion';

const StorySection = () => {
  const stories = [
    { year: '2018', title: 'Pertama Bertemu', desc: 'Kami bertemu pertama kali di kampus saat acara orientasi mahasiswa baru.' },
    { year: '2021', title: 'Mulai Berkencan', desc: 'Setelah berteman lama, kami memutuskan untuk melangkah lebih jauh.' },
    { year: '2023', title: 'Lamaran', desc: 'Kevin melamar Amelia di tempat pertama kali kami bertemu.' },
  ];

  return (
    <section className="py-20 px-4 max-w-3xl mx-auto bg-cream">
      <h2 className="font-great text-5xl text-minang text-center mb-16">Kisah Cinta Kami</h2>
      
      <div className="relative border-l-2 border-minang ml-4 md:ml-1/2 space-y-12">
        {stories.map((story, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`relative pl-8 md:pl-0 ${idx % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 ml-auto'}`}
          >
            {/* Dot */}
            <div className="absolute -left-[9px] md:left-1/2 md:-ml-[9px] top-0 w-4 h-4 rounded-full bg-gold border-4 border-cream shadow-md"></div>
            
            <div className="bg-white p-6 rounded-2xl shadow-md border border-minang/10">
              <span className="text-minang font-bold font-poppins block mb-1">{story.year}</span>
              <h3 className="font-playfair text-xl font-bold mb-2 text-dark">{story.title}</h3>
              <p className="text-gray-600 font-poppins text-sm leading-relaxed">{story.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default StorySection;