import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { submitToGoogleSheet } from '../services/googleSheet';

const RSVPSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    status: 'Hadir',
    guests: '1',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await submitToGoogleSheet(formData);
    setLoading(false);
    if (res.success) {
      setSuccess(true);
      setFormData({ name: '', status: 'Hadir', guests: '1', message: '' });
      setTimeout(() => setSuccess(false), 5000);
    } else {
      alert('Gagal mengirim RSVP, coba lagi.');
    }
  };

  return (
    <section className="py-20 px-4 bg-minang bg-pattern relative">
      {/* Background Ornamen */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/diamond-upholstery.png')]"></div>

      <div className="max-w-xl mx-auto bg-cream p-8 rounded-3xl shadow-2xl border-4 border-gold relative z-10">
        <div className="text-center mb-8">
          <h2 className="font-great text-4xl text-minang mb-2">RSVP</h2>
          <p className="font-poppins text-gray-600 text-sm">Mohon konfirmasi kehadiran Anda</p>
          <div className="w-12 h-1 bg-gold mx-auto mt-2"></div>
        </div>

        {success && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="bg-minang/10 text-minang p-4 rounded-xl mb-6 text-center font-poppins border border-minang">
            Terima kasih! Konfirmasi kehadiran Anda telah terkirim.
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-poppins text-sm font-semibold text-gray-700 mb-1">Nama Lengkap</label>
            <input 
              type="text" 
              name="name" 
              required 
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white border-2 border-gray-200 focus:border-minang focus:outline-none font-poppins text-sm transition-colors"
              placeholder="Masukkan nama Anda"
            />
          </div>

          <div>
            <label className="block font-poppins text-sm font-semibold text-gray-700 mb-1">Konfirmasi</label>
            <select 
              name="status" 
              value={formData.status}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white border-2 border-gray-200 focus:border-minang focus:outline-none font-poppins text-sm"
            >
              <option value="Hadir">Hadir</option>
              <option value="Tidak Hadir">Tidak Hadir</option>
              <option value="Ragu-ragu">Masih Ragu</option>
            </select>
          </div>

          <div>
            <label className="block font-poppins text-sm font-semibold text-gray-700 mb-1">Jumlah Tamu</label>
            <select 
              name="guests" 
              value={formData.guests}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white border-2 border-gray-200 focus:border-minang focus:outline-none font-poppins text-sm"
            >
              {[1, 2].map(num => <option key={num} value={num}>{num} Orang</option>)}
            </select>
          </div>

          <div>
            <label className="block font-poppins text-sm font-semibold text-gray-700 mb-1">Ucapan & Doa</label>
            <textarea 
              name="message" 
              rows="4"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white border-2 border-gray-200 focus:border-minang focus:outline-none font-poppins text-sm"
              placeholder="Tulis ucapan selamat..."
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-minang text-gold py-3 rounded-xl font-poppins font-semibold hover:bg-minang-dark transition-all shadow-md border border-gold disabled:opacity-70"
          >
            {loading ? 'Mengirim...' : 'Kirim Konfirmasi'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default RSVPSection;