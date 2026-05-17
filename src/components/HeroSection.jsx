import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-minang">
      {/* Background Image - Ganti URL ini dengan foto Rumah Gadang/Adat Anda */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-60"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="relative z-10 text-center px-4"
      >
        <p className="font-poppins text-gold text-lg tracking-[0.3em] mb-4 uppercase animate-pulse drop-shadow-md">The Wedding Of</p>
        <h1 className="font-great text-7xl md:text-9xl text-cream mb-2 drop-shadow-lg">Amelia</h1>
        <span className="font-great text-5xl text-gold block -my-4">&</span>
        <h1 className="font-great text-7xl md:text-9xl text-cream mb-6 drop-shadow-lg">Kevin</h1>
        <p className="font-playfair italic text-gold/90 text-xl">Sabtu, 25 November 2023</p>
      </motion.div>
      
      {/* Ornamen Bawah */}
      <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-minang to-transparent"></div>
    </section>
  );
};

export default HeroSection;