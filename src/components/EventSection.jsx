import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaClock, FaCalendarAlt } from 'react-icons/fa';

const EventSection = () => {
  const events = [
    {
      title: "Akad Nikah",
      date: "Sabtu, 25 November 2023",
      time: "08:00 - 10:00 WIB",
      location: "Masjid Agung Al-Azhar, Jakarta Selatan",
    },
    {
      title: "Resepsi Adat",
      date: "Sabtu, 25 November 2023",
      time: "11:00 - 14:00 WIB",
      location: "Gedung Serbaguna Minang, Jakarta",
    }
  ];

  return (
    <section className="py-20 bg-minang bg-pattern relative">
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-great text-5xl text-gold mb-4">Rangkaian Acara</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {events.map((evt, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="bg-cream p-8 rounded-3xl shadow-2xl border-2 border-gold text-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <FaCalendarAlt size={80} className="text-minang" />
              </div>
              
              <h3 className="font-playfair text-2xl font-bold text-minang mb-6 border-b-2 border-gold/30 pb-4 inline-block">{evt.title}</h3>
              
              <div className="space-y-4 text-left z-10 relative">
                <div className="flex items-start gap-4">
                  <div className="bg-minang/10 p-3 rounded-full text-minang"><FaCalendarAlt /></div>
                  <div>
                    <p className="font-poppins font-bold text-gray-700">Tanggal</p>
                    <p className="font-poppins text-gray-600">{evt.date}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-minang/10 p-3 rounded-full text-minang"><FaClock /></div>
                  <div>
                    <p className="font-poppins font-bold text-gray-700">Waktu</p>
                    <p className="font-poppins text-gray-600">{evt.time}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-minang/10 p-3 rounded-full text-minang"><FaMapMarkerAlt /></div>
                  <div>
                    <p className="font-poppins font-bold text-gray-700">Lokasi</p>
                    <p className="font-poppins text-gray-600">{evt.location}</p>
                  </div>
                </div>
              </div>

              <a 
                href="https://goo.gl/maps/example" 
                target="_blank" 
                className="mt-8 inline-block bg-minang text-gold px-6 py-2 rounded-full text-sm font-poppins hover:bg-dark transition-colors border border-gold"
              >
                Lihat Lokasi
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventSection;