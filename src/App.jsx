import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import OpeningScreen from './components/OpeningScreen';
import MusicPlayer from './components/MusicPlayer';
import HeroSection from './components/HeroSection';
import CoupleSection from './components/CoupleSection';
import EventSection from './components/EventSection';
import CountdownSection from './components/CountdownSection';
import StorySection from './components/StorySection';
import GallerySection from './components/GallerySection';
import RSVPSection from './components/RSVPSection';
import GiftSection from './components/GiftSection';
import FooterSection from './components/FooterSection';
import FloatingWhatsapp from './components/FloatingWhatsapp';
import NavbarFloating from './components/NavbarFloating';
import AOS from 'aos';

// Import Audio (Jangan lupa siapkan filenya di folder src/music atau nonaktifkan baris ini)
// import weddingSong from './music/wedding.mp3'; 

function App() {
  const [opened, setOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  // const audioRef = useState(new Audio(weddingSong))[0]; // Aktifkan jika file musik ada
  const audioRef = useState(new Audio())[0]; // Matikan sementara musiknya

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const handleOpen = () => {
    setOpened(true);
    document.body.style.overflow = 'auto'; 
  };

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.pause();
    } else {
      audioRef.play();
    }
    setIsPlaying(!isPlaying);
  };

  const startMusic = () => {
    audioRef.play().then(() => setIsPlaying(true)).catch(e => console.log("Autoplay prevented"));
  };

  if (!opened) {
    document.body.style.overflow = 'hidden';
  }

  return (
    // Background Utama Berubah Jadi Merah Minang
    <div className="font-poppins bg-minang min-h-screen relative text-cream">
      <AnimatePresence>
        {!opened && (
          <OpeningScreen 
            onOpen={handleOpen} 
            onMusicStart={startMusic} 
          />
        )}
      </AnimatePresence>

      <MusicPlayer isPlaying={isPlaying} togglePlay={toggleMusic} />
      
      {opened && (
        <>
          <div id="home"><HeroSection /></div>
          <div id="couple"><CoupleSection /></div>
          <div id="event"><EventSection /></div>
          <div id="countdown"><CountdownSection /></div>
          <div id="story"><StorySection /></div>
          <div id="gallery"><GallerySection /></div>
          <div id="rsvp"><RSVPSection /></div>
          <div id="gift"><GiftSection /></div>
          <FooterSection />
          <FloatingWhatsapp />
          <NavbarFloating />
        </>
      )}
    </div>
  );
}

export default App;