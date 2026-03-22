import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { Heart, Calendar, MapPin, Clock, Volume2, VolumeX, Camera, Gift, MessageSquare, Copy, CheckCircle, Send } from 'lucide-react';

// --- Decorative Components ---
const BatikOrnament = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 0H200V10C95.0659 10 10 95.0659 10 200H0V0Z" fill="currentColor"/>
    <path d="M20 20H160V25C92.3701 25 25 92.3701 25 160H20V20Z" fill="currentColor"/>
    <circle cx="50" cy="50" r="10" fill="currentColor"/>
    <circle cx="90" cy="40" r="6" fill="currentColor"/>
    <circle cx="40" cy="90" r="6" fill="currentColor"/>
  </svg>
);

// --- 3D Gate Component ---
const Gate = ({ onOpen }: { onOpen: () => void }) => {
  const [isOpening, setIsOpening] = useState(false);
  const handleOpen = () => {
    setIsOpening(true);
    setTimeout(onOpen, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex bg-maroon-dark" style={{ perspective: "2000px" }}>
      <motion.div
        initial={{ rotateY: 0 }} animate={{ rotateY: isOpening ? -110 : 0 }} transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        className="w-1/2 h-full bg-maroon origin-left border-r-2 border-gold shadow-[20px_0_50px_rgba(0,0,0,0.7)] relative" style={{ transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-0 bg-batik-kawung" />
        <div className="absolute right-6 top-1/2 -translate-y-1/2 w-3 h-40 bg-gradient-to-b from-gold-light via-gold to-gold-dark rounded-full shadow-lg" style={{ transform: "translateZ(30px)" }} />
      </motion.div>

      <motion.div
        initial={{ rotateY: 0 }} animate={{ rotateY: isOpening ? 110 : 0 }} transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        className="w-1/2 h-full bg-maroon origin-right border-l-2 border-gold shadow-[-20px_0_50px_rgba(0,0,0,0.7)] relative" style={{ transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-0 bg-batik-kawung" />
        <div className="absolute left-6 top-1/2 -translate-y-1/2 w-3 h-40 bg-gradient-to-b from-gold-light via-gold to-gold-dark rounded-full shadow-lg" style={{ transform: "translateZ(30px)" }} />
      </motion.div>

      <AnimatePresence>
        {!isOpening && (
          <motion.div
            exit={{ opacity: 0, scale: 0.8, translateZ: -100 }} transition={{ duration: 0.5 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer"
            style={{ transformStyle: "preserve-3d", transform: "translateZ(50px)" }} onClick={handleOpen}
          >
            <motion.div whileHover={{ scale: 1.05, rotateZ: 5 }} className="w-48 h-48 rounded-full bg-cream border-4 border-gold flex flex-col items-center justify-center shadow-[0_0_40px_rgba(212,175,55,0.5)] relative overflow-hidden">
              <div className="absolute inset-0 bg-batik-kawung-light" />
              <span className="font-great-vibes text-6xl text-maroon relative z-10">R & D</span>
              <span className="font-cinzel text-xs text-gold-dark mt-2 tracking-widest relative z-10">24 . 05 . 2026</span>
            </motion.div>
            <motion.button animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }} className="mt-8 px-8 py-3 bg-gradient-to-r from-gold-dark via-gold to-gold-dark text-maroon-dark font-cinzel font-bold tracking-wider rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.5)] hover:brightness-110 transition-all">
              Buka Undangan
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- 3D Tilt Card ---
const TiltCard = ({ title, date, time, address, icon: Icon }: any) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div onMouseMove={handleMouseMove} onMouseLeave={() => { x.set(0); y.set(0); }} style={{ perspective: 1200 }} className="w-full max-w-md mx-auto my-8">
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative w-full rounded-t-full rounded-b-2xl bg-cream border-2 border-gold shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-10 text-center overflow-hidden">
        <div className="absolute inset-0 bg-batik-kawung-light" />
        <div style={{ transform: "translateZ(60px)" }} className="relative z-10 flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-maroon/10 flex items-center justify-center mb-4 text-maroon"><Icon size={24} /></div>
          <h3 className="font-cinzel text-3xl text-maroon font-bold mb-4">{title}</h3>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mb-6" />
          <div className="space-y-3 mb-8">
            <p className="font-lora text-maroon-dark font-semibold text-lg flex items-center justify-center gap-2"><Calendar size={18} className="text-gold-dark" /> {date}</p>
            <p className="font-lora text-maroon-dark flex items-center justify-center gap-2"><Clock size={18} className="text-gold-dark" /> {time}</p>
          </div>
          <p className="font-lora text-sm text-maroon/80 mb-8 leading-relaxed">{address}</p>
          <button className="px-6 py-3 bg-maroon text-gold font-cinzel text-sm tracking-wider rounded-full hover:bg-maroon-dark shadow-lg transition-colors flex items-center gap-2 border border-gold/30">
            <MapPin size={16} /> Lihat Lokasi
          </button>
        </div>
        <div style={{ transform: "translateZ(20px)" }} className="absolute inset-4 border border-gold/40 rounded-t-full rounded-b-xl pointer-events-none" />
      </motion.div>
    </motion.div>
  );
};

// --- Music Player ---
const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = 0.5;
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      isPlaying ? audioRef.current.pause() : audioRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <audio ref={audioRef} loop src="https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=wedding-piano-100693.mp3" />
      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={togglePlay} className="w-14 h-14 bg-gradient-to-br from-gold-light to-gold-dark text-maroon-dark rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.4)] border-2 border-cream/50">
        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </motion.button>
    </div>
  );
};

// --- Main App Component ---
export default function App() {
  const [isGateOpen, setIsGateOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scaleHero = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  const [copied, setCopied] = useState(false);
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-cream font-lora selection:bg-gold selection:text-maroon-dark">
      <AnimatePresence>
        {!isGateOpen && <Gate onOpen={() => setIsGateOpen(true)} />}
      </AnimatePresence>

      {isGateOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="relative">
          <MusicPlayer />

          {/* Hero Section */}
          <section className="relative h-screen flex items-center justify-center overflow-hidden bg-maroon-dark">
            <motion.div style={{ y: yBg }} className="absolute inset-0 opacity-40">
              <img src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop" alt="Wedding" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark via-maroon-dark/80 to-transparent" />
            </motion.div>
            <motion.div style={{ opacity: opacityHero, scale: scaleHero }} className="relative z-10 text-center px-4 flex flex-col items-center">
              <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="text-gold font-cinzel tracking-[0.3em] text-sm md:text-base mb-6 uppercase">
                The Wedding Of
              </motion.p>
              <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }} className="font-great-vibes text-7xl md:text-9xl text-cream mb-4 text-shadow-gold">
                Raden & Dewi
              </motion.h1>
              <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1, duration: 1 }} className="w-32 h-[1px] bg-gold my-6" />
              <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.2 }} className="text-gold-light font-cinzel tracking-widest text-lg md:text-xl">
                24 . 05 . 2026
              </motion.p>
            </motion.div>
          </section>

          {/* Intro & Couple Section */}
          <section className="py-24 px-4 bg-cream relative overflow-hidden">
            <div className="absolute inset-0 bg-batik-kawung-light opacity-50" />
            <BatikOrnament className="absolute top-0 left-0 w-32 h-32 text-gold opacity-40" />
            <BatikOrnament className="absolute bottom-0 right-0 w-32 h-32 text-gold opacity-40 rotate-180" />
            
            <div className="max-w-4xl mx-auto relative z-10 text-center">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}>
                <Heart className="mx-auto text-gold mb-6" size={32} />
                <p className="text-maroon-dark italic text-lg md:text-xl leading-relaxed mb-16 max-w-2xl mx-auto">
                  "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang."
                  <br/><span className="text-sm font-cinzel mt-4 block text-gold-dark">(QS. Ar-Rum: 21)</span>
                </p>
              </motion.div>

              <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
                <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="flex flex-col items-center">
                  <div className="w-56 h-72 rounded-t-full border-4 border-gold p-2 mb-6 shadow-xl relative group bg-maroon-dark">
                    <div className="w-full h-full rounded-t-full overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop" alt="Groom" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90" />
                    </div>
                    <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-maroon rounded-full border-2 border-gold flex items-center justify-center text-gold font-cinzel font-bold shadow-lg">R</div>
                  </div>
                  <h2 className="font-great-vibes text-4xl text-maroon font-bold mb-2">Raden Mas</h2>
                  <p className="font-cinzel text-sm text-maroon-dark/70 tracking-wider">Putra dari Bpk. Susilo & Ibu Hartini</p>
                </motion.div>

                <span className="font-great-vibes text-6xl text-gold">&</span>

                <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="flex flex-col items-center">
                  <div className="w-56 h-72 rounded-t-full border-4 border-gold p-2 mb-6 shadow-xl relative group bg-maroon-dark">
                    <div className="w-full h-full rounded-t-full overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1546525848-3ce03ca516f6?q=80&w=800&auto=format&fit=crop" alt="Bride" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90" />
                    </div>
                    <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-maroon rounded-full border-2 border-gold flex items-center justify-center text-gold font-cinzel font-bold shadow-lg">D</div>
                  </div>
                  <h2 className="font-great-vibes text-4xl text-maroon font-bold mb-2">Dewi Ayu</h2>
                  <p className="font-cinzel text-sm text-maroon-dark/70 tracking-wider">Putri dari Bpk. Kusuma & Ibu Lestari</p>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Love Story Section */}
          <section className="py-24 px-4 bg-maroon-dark relative overflow-hidden">
            <div className="absolute inset-0 bg-batik-truntum opacity-20" />
            <div className="max-w-4xl mx-auto relative z-10">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                <h2 className="font-cinzel text-4xl md:text-5xl text-gold font-bold mb-4">Kisah Cinta</h2>
                <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
              </motion.div>
              
              <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gold before:to-transparent">
                {[
                  { year: '2020', title: 'Pertemuan Pertama', desc: 'Berawal dari sebuah acara kebudayaan di Yogyakarta, pandangan pertama yang menumbuhkan benih-benih ketertarikan.' },
                  { year: '2023', title: 'Menjalin Kasih', desc: 'Setelah lama berteman dan saling mengenal, kami memutuskan untuk melangkah bersama dalam ikatan kasih.' },
                  { year: '2025', title: 'Lamaran', desc: 'Dengan restu kedua orang tua dan keluarga besar, kami mengikat janji untuk menuju jenjang pernikahan.' }
                ].map((item, index) => (
                  <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.2 }} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-maroon-dark bg-gold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(212,175,55,0.5)] z-10">
                      <Heart size={16} className="text-maroon-dark" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-panel p-6 rounded-xl shadow-lg hover:-translate-y-1 transition-transform">
                      <span className="font-cinzel text-gold-dark font-bold text-xl">{item.year}</span>
                      <h3 className="font-lora font-bold text-maroon text-lg mt-1 mb-2">{item.title}</h3>
                      <p className="text-maroon-dark/80 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Event Details Section */}
          <section className="py-24 px-4 bg-maroon relative overflow-hidden">
            <div className="absolute inset-0 bg-batik-kawung opacity-10" />
            <div className="max-w-6xl mx-auto relative z-10">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                <h2 className="font-cinzel text-4xl md:text-5xl text-gold font-bold mb-4">Rangkaian Acara</h2>
                <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
              </motion.div>
              <div className="flex flex-col lg:flex-row justify-center gap-8 lg:gap-16">
                <TiltCard title="Akad Nikah" date="Minggu, 24 Mei 2026" time="08:00 WIB - Selesai" address="Masjid Agung At-Tin, Taman Mini Indonesia Indah, Jakarta Timur" icon={Heart} />
                <TiltCard title="Resepsi" date="Minggu, 24 Mei 2026" time="11:00 WIB - 14:00 WIB" address="Gedung Sasono Langen Budoyo, Taman Mini Indonesia Indah, Jakarta Timur" icon={Heart} />
              </div>
            </div>
          </section>

          {/* Gallery Section */}
          <section className="py-24 px-4 bg-cream relative overflow-hidden">
            <div className="absolute inset-0 bg-batik-kawung-light opacity-50" />
            <div className="max-w-5xl mx-auto relative z-10">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                <Camera className="mx-auto text-gold mb-4" size={32} />
                <h2 className="font-cinzel text-4xl md:text-5xl text-maroon font-bold mb-4">Galeri Bahagia</h2>
                <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
              </motion.div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=800&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=800&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop"
                ].map((src, i) => (
                  <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="overflow-hidden rounded-lg shadow-lg border-2 border-gold/30 group">
                    <img src={src} alt={`Gallery ${i}`} className="w-full h-48 md:h-64 object-cover group-hover:scale-110 transition-transform duration-500" />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Gift Section */}
          <section className="py-24 px-4 bg-maroon-dark relative overflow-hidden">
            <div className="absolute inset-0 bg-batik-truntum opacity-20" />
            <div className="max-w-3xl mx-auto relative z-10 text-center">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
                <Gift className="mx-auto text-gold mb-4" size={32} />
                <h2 className="font-cinzel text-4xl md:text-5xl text-gold font-bold mb-4">Kirim Hadiah</h2>
                <p className="text-cream/80 font-lora">Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika Anda bermaksud memberikan tanda kasih, dapat melalui:</p>
              </motion.div>
              
              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="bg-cream p-8 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] border-2 border-gold max-w-md mx-auto relative overflow-hidden">
                <div className="absolute inset-0 bg-batik-kawung-light opacity-30" />
                <div className="relative z-10">
                  <h3 className="font-cinzel text-2xl text-maroon font-bold mb-2">BCA</h3>
                  <p className="font-mono text-xl text-maroon-dark tracking-widest mb-2">1234 5678 90</p>
                  <p className="font-lora text-maroon/70 mb-6">a.n Raden Mas</p>
                  <button onClick={() => handleCopy("1234567890")} className="px-6 py-2 bg-gradient-to-r from-gold-dark via-gold to-gold-dark text-maroon-dark font-cinzel font-bold rounded-full hover:brightness-110 transition-all flex items-center justify-center gap-2 mx-auto shadow-md">
                    {copied ? <><CheckCircle size={18} /> Tersalin</> : <><Copy size={18} /> Salin No. Rekening</>}
                  </button>
                </div>
              </motion.div>
            </div>
          </section>

          {/* RSVP Section */}
          <section className="py-24 px-4 bg-cream relative overflow-hidden">
            <div className="absolute inset-0 bg-batik-kawung-light opacity-50" />
            <div className="max-w-2xl mx-auto relative z-10">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
                <MessageSquare className="mx-auto text-gold mb-4" size={32} />
                <h2 className="font-cinzel text-4xl md:text-5xl text-maroon font-bold mb-4">RSVP & Ucapan</h2>
                <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
              </motion.div>
              
              <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-panel p-8 rounded-2xl shadow-xl" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-4">
                  <div>
                    <label className="block font-cinzel text-maroon-dark mb-1">Nama Lengkap</label>
                    <input type="text" className="w-full px-4 py-2 rounded-lg border border-gold/50 bg-white/50 focus:outline-none focus:ring-2 focus:ring-gold text-maroon-dark" placeholder="Nama Anda" required />
                  </div>
                  <div>
                    <label className="block font-cinzel text-maroon-dark mb-1">Kehadiran</label>
                    <select className="w-full px-4 py-2 rounded-lg border border-gold/50 bg-white/50 focus:outline-none focus:ring-2 focus:ring-gold text-maroon-dark">
                      <option>Hadir</option>
                      <option>Tidak Hadir</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-cinzel text-maroon-dark mb-1">Pesan & Doa</label>
                    <textarea rows={4} className="w-full px-4 py-2 rounded-lg border border-gold/50 bg-white/50 focus:outline-none focus:ring-2 focus:ring-gold text-maroon-dark" placeholder="Tuliskan doa untuk mempelai..." required></textarea>
                  </div>
                  <button type="submit" className="w-full py-3 bg-maroon text-gold font-cinzel font-bold rounded-lg hover:bg-maroon-dark transition-colors flex items-center justify-center gap-2 shadow-md">
                    <Send size={18} /> Kirim Ucapan
                  </button>
                </div>
              </motion.form>
            </div>
          </section>

          {/* Closing Section */}
          <section className="py-32 px-4 bg-maroon-dark text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-batik-kawung opacity-20" />
            <BatikOrnament className="absolute top-0 left-0 w-32 h-32 text-gold opacity-40" />
            <BatikOrnament className="absolute bottom-0 right-0 w-32 h-32 text-gold opacity-40 rotate-180" />
            
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className="relative z-10 max-w-2xl mx-auto">
              <h2 className="font-great-vibes text-5xl md:text-6xl text-gold mb-8">Terima Kasih</h2>
              <p className="font-lora text-cream/90 text-lg leading-relaxed mb-12">
                Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.
              </p>
              <p className="font-cinzel font-bold text-gold tracking-widest">
                Kami yang berbahagia,
              </p>
              <p className="font-great-vibes text-4xl text-cream mt-4">
                Raden & Dewi
              </p>
            </motion.div>
          </section>
        </motion.div>
      )}
    </div>
  );
}
