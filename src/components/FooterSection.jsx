import React from 'react';

const FooterSection = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diamond-upholstery.png')] opacity-10"></div>
      <div className="relative z-10 px-4">
        <h2 className="font-great text-4xl text-gold mb-4">Amelia & Kevin</h2>
        <p className="font-poppins text-gray-400 text-sm mb-8">Terima kasih atas doa dan restu Anda</p>
        <p className="font-poppins text-xs text-gray-600">
          &copy; 2023 Wedding Invitation. Created with ❤️
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;