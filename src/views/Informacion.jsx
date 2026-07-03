import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import logoCosmicos from '../assets/logo_cosmicos.jpg'; 

export default function Informacion() {
  const navigate = useNavigate();
  
  const telefonoWhatsApp = "573001234567";
  const mensajeBase = encodeURIComponent("¡Hola Cósmicos Club! Vengo de la web y me gustaría reservar una cita ahora.");
  const urlWhatsapp = `https://wa.me/${telefonoWhatsApp}?text=${mensajeBase}`;

  const servicios = [
    { id: 1, nombre: "Corte de Pelo", desc: "Estilo personalizado, lavado y acabado premium con productos selectos.", precio: "$30.000" },
    { id: 2, nombre: "Recorte de Barba", desc: "Ritual clásico con toalla caliente, perfilado milimétrico y aceites esenciales.", precio: "$20.000" },
    { id: 3, nombre: "Afeitado Clásico", desc: "Experiencia tradicional a navaja, espuma artesanal y masaje facial hidratante.", precio: "$25.000" }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.adminAccess} onClick={() => navigate('/login')} title="Configuración">⚙️</div>

      <nav style={styles.navbar}>
        <div style={styles.navLogoContainer}>
          <img src={logoCosmicos} alt="Emblema Cósmicos" style={styles.navLogoImg} />
          <span style={styles.navBrandName}>CÓSMICOS CLUB</span>
        </div>
        <div style={styles.navLinks}>
          <Link to="/servicios" style={{ ...styles.navLinkItem, textDecoration: 'none' }}>Servicios</Link>
          <span style={styles.navLinkItem} onClick={() => navigate('/membresia')}>Membresías</span>
          <span style={styles.navLinkItem}>Contacto</span>
          <a href={urlWhatsapp} target="_blank" rel="noopener noreferrer" style={styles.btnNavCta}>Contactar</a>
        </div>
      </nav>

      <header style={styles.heroSection}>
        <div style={styles.heroContentLeft}>
          <div style={styles.logoWrapper}>
            <img src={logoCosmicos} alt="Emblema Oficial Cósmicos Club" style={styles.heroMainLogo} />
          </div>
          <h1 style={styles.heroTitle}>EXPERIENCIA DE BARBERÍA DE ÉLITE</h1>
          <p style={styles.heroSubtitle}>Tu Estilo Elevado al Máximo Nivel</p>
          <p style={styles.tagline}>"DONDE EL ESTILO ES LEY"</p>
          <div style={styles.heroCtaWrapper}>
            <a href={urlWhatsapp} target="_blank" rel="noopener noreferrer" style={styles.btnPrimaryHero}>
              ¡RESERVA TU CITA AHORA!
            </a>
          </div>
        </div>
        <div style={styles.heroImageRight}>
          <div style={styles.imageOverlayShadow}></div>
        </div>
      </header>

      <section style={styles.servicesSection}>
        <h2 style={styles.sectionTitle}>Nuestros Servicios de Autor</h2>
        <p style={styles.sectionSubtitle}>Cada servicio incluye una experiencia inmersiva diseñada para el caballero moderno.</p>
        <div style={styles.gridContainer}>
          {servicios.map((s) => (
            <div key={s.id} style={styles.serviceCard}>
              <div style={styles.cardHeaderDecoration}></div>
              <h3 style={styles.cardTitle}>{s.nombre}</h3>
              <p style={styles.cardDescription}>{s.desc}</p>
              <div style={styles.cardFooter}>
                <span style={styles.cardPrice}>{s.precio}</span>
                <a href={urlWhatsapp} target="_blank" rel="noopener noreferrer" style={styles.btnCardAction}>
                  Agendar
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer style={styles.footerContainer}>
        <div style={styles.footerContent}>
          <p style={styles.footerBrand}>CÓSMICOS CLUB © 2026</p>
          <p style={styles.footerHours}>Lunes a Sábado: 9:00 AM - 8:00 PM | Domingos: 10:00 AM - 4:00 PM</p>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', backgroundColor: '#141210', color: '#f5efe6', fontFamily: "'Segoe UI', Roboto, sans-serif" },
  adminAccess: { position: 'absolute', top: '90px', right: '20px', cursor: 'pointer', opacity: 0.15, fontSize: '1.2rem', zIndex: 10 },
  navbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 50px', backgroundColor: '#1e1b18', borderBottom: '1px solid #2b2622', boxShadow: '0 4px 20px rgba(0,0,0,0.4)' },
  navLogoContainer: { display: 'flex', alignItems: 'center', gap: '15px' },
  navLogoImg: { width: '45px', height: '45px', objectFit: 'cover', borderRadius: '50%', border: '1px solid #d4af37' },
  navBrandName: { color: '#d4af37', fontWeight: 'bold', letterSpacing: '2px', fontSize: '1.1rem' },
  navLinks: { display: 'flex', alignItems: 'center', gap: '25px' },
  navLinkItem: { color: '#b5a897', cursor: 'pointer', fontSize: '0.95rem', fontWeight: '500', transition: '0.3s' },
  btnNavCta: { backgroundColor: '#d4af37', color: '#141210', padding: '8px 18px', borderRadius: '4px', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.9rem' },
  heroSection: { display: 'flex', minHeight: '85vh', borderBottom: '1px solid #2b2622', overflow: 'hidden', position: 'relative' },
  heroContentLeft: { flex: '1.2', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '60px 80px', backgroundColor: '#141210', zIndex: 2 },
  logoWrapper: { display: 'inline-block', marginBottom: '25px' },
  heroMainLogo: { width: '160px', height: '160px', objectFit: 'cover', borderRadius: '50%', border: '3px solid #d4af37', boxShadow: '0px 8px 25px rgba(212,175,55,0.25)' },
  heroTitle: { color: '#d4af37', fontSize: '3.2rem', fontWeight: '800', margin: '0 0 10px 0', letterSpacing: '1px', lineHeight: '1.15' },
  heroSubtitle: { color: '#f5efe6', fontSize: '1.5rem', margin: '0 0 10px 0', fontWeight: '400' },
  tagline: { color: '#aa8453', fontSize: '1.1rem', letterSpacing: '4px', fontWeight: 'bold', margin: '0 0 40px 0' },
  heroCtaWrapper: { display: 'flex', gap: '20px' },
  btnPrimaryHero: { backgroundColor: '#d4af37', color: '#141210', padding: '16px 36px', fontSize: '1.05rem', fontWeight: 'bold', textDecoration: 'none', borderRadius: '4px', letterSpacing: '1px', boxShadow: '0 6px 20px rgba(212,175,55,0.3)', textTransform: 'uppercase' },
  heroImageRight: { flex: '1', backgroundImage: 'url("https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1000")', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' },
  imageOverlayShadow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(90deg, #141210 0%, rgba(20,18,16,0.5) 30%, rgba(20,18,16,0) 100%)' },
  servicesSection: { maxWidth: '1200px', margin: '0 auto', padding: '80px 40px' },
  sectionTitle: { color: '#d4af37', fontSize: '2.4rem', textAlign: 'center', margin: '0 0 10px 0', letterSpacing: '1px' },
  sectionSubtitle: { color: '#b5a897', textAlign: 'center', fontSize: '1.05rem', marginBottom: '60px' },
  gridContainer: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' },
  serviceCard: { backgroundColor: '#1e1b18', border: '1px solid #2b2622', borderRadius: '4px', padding: '35px', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' },
  cardHeaderDecoration: { position: 'absolute', top: 0, left: 0, right: 0, height: '4px', backgroundColor: '#d4af37' },
  cardTitle: { color: '#f5efe6', fontSize: '1.5rem', margin: '0 0 15px 0', fontWeight: '600' },
  cardDescription: { color: '#b5a897', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '30px', flexGrow: 1 },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '15px', borderTop: '1px solid #2b2622' },
  cardPrice: { color: '#d4af37', fontSize: '1.4rem', fontWeight: 'bold' },
  btnCardAction: { backgroundColor: 'transparent', border: '1px solid #aa8453', color: '#aa8453', padding: '8px 20px', borderRadius: '4px', textDecoration: 'none', fontWeight: '600', fontSize: '0.9rem' },
  footerContainer: { backgroundColor: '#100e0d', borderTop: '1px solid #1e1b18', padding: '40px 20px', textAlign: 'center' },
  footerContent: { maxWidth: '600px', margin: '0 auto' },
  footerBrand: { color: '#aa8453', fontWeight: 'bold', margin: '0 0 10px 0', letterSpacing: '2px' },
  footerHours: { color: '#7a7164', fontSize: '0.9rem', margin: 0 }
};