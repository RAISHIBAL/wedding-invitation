import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram } from 'react-icons/fa';

const CoupleSection = () => {
  return (
    <section className="py-20 px-4 max-w-4xl mx-auto bg-cream text-dark relative">
      {/* Hiasan Atas */}
      <div className="absolute top-0 left-0 w-full h-8 bg-minang rounded-b-[50px]"></div>

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16 mt-8"
      >
        <h2 className="font-great text-5xl text-minang mb-4">Mempelai</h2>
        <div className="w-24 h-1 bg-gold mx-auto mb-4"></div>
        <p className="font-poppins text-gray-600 max-w-md mx-auto italic">
          "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri..."
        </p>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-12 justify-center items-center">
        {/* Bride */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="w-48 h-48 md:w-64 md:h-64 mx-auto rounded-full overflow-hidden border-4 border-gold shadow-2xl mb-6 relative group">
            <img src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=600&auto=format&fit=crop" alt="Bride" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute bottom-0 w-full bg-minang text-gold py-2 font-poppins text-sm">Amelia Putri</div>
          </div>
          <h3 className="font-playfair text-3xl font-bold text-minang mb-2">Amelia Putri, S.Kom</h3>
          <p className="font-poppins text-gray-600 text-sm mb-4">Putri dari Bpk. Hendra & Ibu Linda</p>
          <a href="#" className="inline-flex items-center gap-2 text-gold hover:text-minang transition border-b border-gold pb-1"><FaInstagram /> @amelia_putri</a>
        </motion.div>

        {/* Groom */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="w-48 h-48 md:w-64 md:h-64 mx-auto rounded-full overflow-hidden border-4 border-gold shadow-2xl mb-6 relative group">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop" alt="Groom" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
             <div className="absolute bottom-0 w-full bg-minang text-gold py-2 font-poppins text-sm">Kevin Pratama</div>
          </div>
          <h3 className="font-playfair text-3xl font-bold text-minang mb-2">Kevin Pratama, S.T.</h3>
          <p className="font-poppins text-gray-600 text-sm mb-4">Putra dari Bpk. Budi & Ibu Siti</p>
          <a href="#" className="inline-flex items-center gap-2 text-gold hover:text-minang transition border-b border-gold pb-1"><FaInstagram /> @kevin_pratama</a>
        </motion.div>
      </div>
    </section>
  );
};

export default CoupleSection;