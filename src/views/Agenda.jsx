import React from 'react';

export default function Agenda() {
  // Configuración de redirección a WhatsApp para agendar
  const telefonoWhatsApp = "573001234567"; 
  const mensaje = encodeURIComponent("¡Hola Cósmicos Club! Quiero agendar un espacio para hoy.");
  const urlWhatsapp = `https://wa.me/${telefonoWhatsApp}?text=${mensaje}`;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Agendamiento de Citas</h2>
      <p style={styles.text}>
        Para garantizarte la mejor atención y un servicio personalizado y sin esperas, 
        gestionamos todos nuestros turnos directamente a través de WhatsApp.
      </p>
      
      <div style={styles.card}>
        <h3>Horarios de Atención</h3>
        <p>📆 Lunes a Sábado: 9:00 AM - 8:00 PM</p>
        <p>📆 Domingos y Festivos: 10:00 AM - 4:00 PM</p>
        
        <a href={urlWhatsapp} target="_blank" rel="noopener noreferrer" style={styles.btn}>
          Solicitar Turno Ahora
        </a>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '40px 20px', maxWidth: '600px', margin: '0 auto', textAlign: 'center', fontFamily: 'sans-serif' },
  // Aca le ponemos los estilos a lo que son los contenedores
  title: { color: '#d4af37', fontSize: '2rem', marginBottom: '20px' },
  // Aca le ponemos estilos al titulo
  text: { color: '#e6e1da', lineHeight: '1.6', marginBottom: '30px' },
  // Aca le ponemos los estilos a lo que es, el tipo de texto
  card: { backgroundColor: '#1e1b18', border: '1px solid #3a332d', padding: '30px', borderRadius: '4px', boxShadow: '0 4px 15px rgba(0,0,0,0.5)' },
  // Aca le ponemos los estilos a las tarjetas
  btn: { display: 'inline-block', backgroundColor: '#d4af37', color: '#141210', padding: '12px 30px', fontWeight: 'bold', textDecoration: 'none', borderRadius: '4px', marginTop: '20px', letterSpacing: '1px' }
  // Aca le ponemos los estilos a los btn, en este caso, estos se usan para llamar clases, como tailwind, la verdad no recuerdo si si es asi
};

