import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCopy, FaCheck, FaQrcode } from 'react-icons/fa';

const GiftSection = () => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const banks = [
    { name: 'BCA', rek: '1234567890', owner: 'Amelia Putri' },
    { name: 'DANA', rek: '081234567890', owner: 'Kevin Pratama' },
  ];

  return (
    <section className="py-20 px-4 bg-cream">
      <div className="text-center mb-12">
        <h2 className="font-great text-5xl text-gold mb-2">Wedding Gift</h2>
        <p className="font-poppins text-gray-500">Doa restu Anda merupakan karunia yang sangat berarti bagi kami.</p>
      </div>

      <div className="max-w-2xl mx-auto grid md:grid-cols-2 gap-6">
        {banks.map((bank, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -5 }}
            className="bg-white p-6 rounded-2xl shadow-lg border-t-4 border-gold text-center"
          >
            <h3 className="font-bold text-2xl text-gray-800 mb-4 font-playfair">{bank.name}</h3>
            <p className="font-poppins text-gray-600 mb-1">No. Rekening</p>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="font-mono text-xl font-bold tracking-wider text-gray-800">{bank.rek}</span>
              <button onClick={() => copyToClipboard(bank.rek)} className="text-gold hover:text-dark-gold transition">
                {copied ? <FaCheck /> : <FaCopy />}
              </button>
            </div>
            <p className="font-poppins text-sm text-gray-500">a.n {bank.owner}</p>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-8 text-center">
         <div className="inline-block bg-white p-4 rounded-xl shadow-md">
            <FaQrcode size={150} className="text-gray-800 mx-auto" />
            <p className="font-poppins text-sm mt-2 text-gray-500">Scan untuk QRIS</p>
         </div>
      </div>
    </section>
  );
};

export default GiftSection;