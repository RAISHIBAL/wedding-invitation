import React from 'react';
import Countdown from 'react-countdown';
import { motion } from 'framer-motion';

const Completionist = () => <span className="text-gold font-playfair text-xl">Acara Telah Dimulai!</span>;

const renderer = ({ days, hours, minutes, seconds, completed }) => {
  if (completed) {
    return <Completionist />;
  } else {
    return (
      <div className="grid grid-cols-4 gap-4 text-center max-w-lg mx-auto">
        {[
          { val: days, label: 'Hari' },
          { val: hours, label: 'Jam' },
          { val: minutes, label: 'Menit' },
          { val: seconds, label: 'Detik' },
        ].map((item, i) => (
          <div key={i} className="bg-cream p-4 rounded-2xl shadow-xl border border-gold/30 backdrop-blur-sm">
            <span className="block text-3xl md:text-4xl font-bold text-minang font-poppins">{item.val}</span>
            <span className="text-xs text-gray-600 uppercase tracking-widest font-semibold">{item.label}</span>
          </div>
        ))}
      </div>
    );
  }
};

const CountdownSection = () => {
  const weddingDate = new Date("2023-11-25T08:00:00");

  return (
    <section className="py-16 px-4 bg-cream relative">
       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        <h2 className="font-great text-5xl text-minang mb-2">Menuju Hari Bahagia</h2>
        <div className="w-20 h-1 bg-gold mx-auto mb-8"></div>
        <Countdown date={weddingDate} renderer={renderer} />
      </motion.div>
    </section>
  );
};

export default CountdownSection;