import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const GallerySection = () => {
  const images = [
    "https://images.unsplash.com/photo-1511285560982-1351cdeb9821?w=600&h=800&fit=crop",
    "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=800&fit=crop",
    "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&h=800&fit=crop",
    "https://images.unsplash.com/photo-1522673607200-1645062cd958?w=600&h=800&fit=crop",
    "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&h=800&fit=crop",
  ];

  return (
    <section className="py-20 bg-minang bg-pattern">
      <div className="text-center mb-12">
        <h2 className="font-great text-5xl text-gold mb-2">Galeri Foto</h2>
        <div className="w-16 h-1 bg-gold mx-auto"></div>
      </div>

      <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={'auto'}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={true}
        modules={[Autoplay, Pagination, EffectCoverflow]}
        className="mySwiper w-full"
      >
        {images.map((src, idx) => (
          <SwiperSlide key={idx} className="w-3/4 md:w-1/3 bg-cream p-2 rounded-2xl shadow-xl border-2 border-gold">
            <img src={src} className="w-full h-80 object-cover rounded-xl" alt={`Gallery ${idx}`} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default GallerySection;