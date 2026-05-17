import React from 'react';
import { FaMusic, FaPause, FaPlay } from 'react-icons/fa';

const MusicPlayer = ({ isPlaying, togglePlay }) => {
  return (
    <button 
      onClick={togglePlay}
      className={`fixed top-4 right-4 z-50 bg-minang/80 backdrop-blur-md border border-gold p-3 rounded-full shadow-lg text-gold transition-all duration-500 ${isPlaying ? 'rotate-180' : 'rotate-0'}`}
    >
      {isPlaying ? <FaPause size={20} /> : <FaPlay size={20} />}
    </button>
  );
};

export default MusicPlayer;