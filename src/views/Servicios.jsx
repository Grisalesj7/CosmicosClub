import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { motion } from 'framer-motion';

// Importa estilos de Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const serviciosData = [
  { id: 1, title: 'Corte Clásico', desc: 'Precisión técnica y estilo atemporal.', img: '/img/Corte1.jpeg' },
  { id: 2, title: 'Barba de Élite', desc: 'Perfilado con navaja, toalla caliente y aceites.', img: '/img/Corte2.jpeg' },
  { id: 3, title: 'Experiencia Total', desc: 'Corte + Barba + Mascarilla facial.', img: '/img/Corte3.jpeg' },
  { id: 4, title: 'Estilo Premium', desc: 'Diseño personalizado y acabado final.', img: '/img/Corte4.jpeg' },
];

const Servicios = () => {
  return (
    <div style={{ backgroundColor: '#141210', minHeight: '100vh', padding: '60px 20px', color: '#f5efe6' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ maxWidth: '1000px', margin: '0 auto' }}
      >
        <h2 style={{ color: '#d4af37', fontSize: '3rem', textAlign: 'center', marginBottom: '20px' }}>Nuestros Servicios</h2>
        <p style={{ textAlign: 'center', color: '#b5a897', marginBottom: '50px' }}>
          En Cósmicos Club no solo cortamos cabello, diseñamos tu imagen personal con estándares de lujo.
        </p>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          autoplay={{ delay: 3500 }}
          pagination={{ clickable: true }}
          style={{ paddingBottom: '50px' }}
        >
          {serviciosData.map((s) => (
            <SwiperSlide key={s.id}>
              <div style={{ backgroundColor: '#1e1b18', borderRadius: '15px', overflow: 'hidden', border: '1px solid #d4af3733' }}>
                {/* Referencia correcta a archivos en public/img */}
                <img src={s.img} alt={s.title} style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
                <div style={{ padding: '20px' }}>
                  <h3 style={{ color: '#d4af37', fontSize: '1.5rem', marginBottom: '10px' }}>{s.title}</h3>
                  <p style={{ color: '#b5a897', fontSize: '0.9rem' }}>{s.desc}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </div>
  );
};

export default Servicios;