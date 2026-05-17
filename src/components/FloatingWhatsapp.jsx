import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const FloatingWhatsapp = () => {
  const message = "Halo Amelia & Kevin, selamat ya! Saya ingin mengucapkan selamat.";
  const link = `https://wa.me/?text=${encodeURIComponent(message)}`;

  return (
    <a href={link} target="_blank" className="fixed bottom-24 right-4 z-40 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all hover:scale-110">
      <FaWhatsapp size={24} />
    </a>
  );
};

export default FloatingWhatsapp;