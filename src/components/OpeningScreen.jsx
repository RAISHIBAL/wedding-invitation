import React from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';

const OpeningScreen = ({ onOpen, onMusicStart }) => {
  const [searchParams] = useSearchParams();
  const guestName = searchParams.get('to') || 'Tamu Undangan';

  return (
    <motion.div 
      initial={{ opacity: 1 }} 
      exit={{ opacity: 0, scale: 1.1 }} 
      transition={{ duration: 1 }}
      className="fixed inset-0 z-[100] bg-minang bg-pattern flex flex-col items-center justify-center text-center p-6"
    >
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-minang-dark via-transparent to-minang/50"></div>
      
      <motion.div 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.5 }}
        className="relative z-10 bg-cream/95 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border-4 border-gold max-w-sm w-full mx-auto"
      >
        <div className="w-16 h-1 bg-gold mx-auto mb-4"></div>
        <p className="font-poppins text-xs uppercase tracking-[0.2em] text-minang mb-2">The Wedding Of</p>
        <h1 className="font-great text-6xl text-minang mb-2">Amelia & Kevin</h1>
        
        <p className="font-poppins text-gray-600 mb-2">Kepada Yth. Bapak/Ibu/Saudara/i:</p>
        <h3 className="font-playfair text-3xl font-bold text-minang mb-8 border-b-2 border-gold/30 inline-block pb-2">{guestName}</h3>
        
        <button 
          onClick={() => { onOpen(); onMusicStart(); }}
          className="bg-minang text-gold border-2 border-gold hover:bg-gold hover:text-minang px-8 py-3 rounded-full font-poppins font-semibold transition-all shadow-lg flex items-center gap-2 mx-auto"
        >
          <span>Buka Undangan</span>
        </button>
      </motion.div>
    </motion.div>
  );
};

export default OpeningScreen;