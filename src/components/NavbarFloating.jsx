import React from 'react';
import { FaHome, FaHeart, FaImages, FaCommentDots } from 'react-icons/fa';

const NavbarFloating = () => {
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const menus = [
    { id: 'home', icon: <FaHome size={20} />, label: 'Home' },
    { id: 'couple', icon: <FaHeart size={20} />, label: 'Couple' },
    { id: 'event', icon: <FaHome size={20} />, label: 'Event' }, // Using home as placeholder or change to Calendar
    { id: 'gallery', icon: <FaImages size={20} />, label: 'Gallery' },
    { id: 'rsvp', icon: <FaCommentDots size={20} />, label: 'RSVP' },
  ];

  return (
    <nav className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white/80 backdrop-blur-md border border-white/40 rounded-full px-6 py-3 shadow-glass z-40 flex gap-6 md:gap-8 items-center">
      {menus.map((menu) => (
        <button 
          key={menu.id} 
          onClick={() => scrollTo(menu.id)}
          className="text-gray-400 hover:text-gold transition-colors flex flex-col items-center gap-1"
        >
          {menu.icon}
        </button>
      ))}
    </nav>
  );
};

export default NavbarFloating;