import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Membresia() {
  const navigate = useNavigate();

  const planes = [
    {
      id: 1,
      nombre: "Plan Caballero",
      precio: "$60.000 /mes",
      beneficios: ["2 Cortes de Autor al mes", "1 Perfilado de cejas", "Bebida de cortesía en cada visita", "10% de descuento en productos"]
    },
    {
      id: 2,
      nombre: "Plan Cósmico VIP",
      precio: "$100.000 /mes",
      beneficios: ["Cortes ilimitados al mes", "Mantenimiento de barba ilimitado", "Acceso prioritario sin fila", "Bebidas premium ilimitadas", "20% de descuento en productos"]
    }
  ];

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h2 style={styles.title}>Club de Miembros</h2>
        <p style={styles.subtitle}>Únete a la élite de Cósmicos Club y mantén tu estilo intacto siempre.</p>
      </header>

      <div style={styles.grid}>
        {planes.map((plan) => (
          <div key={plan.id} style={styles.card}>
            <h3 style={styles.planName}>{plan.nombre}</h3>
            <div style={styles.price}>{plan.precio}</div>
            <ul style={styles.benefitsList}>
              {plan.beneficios.map((b, index) => (
                <li key={index} style={styles.benefitItem}>✓ {b}</li>
              ))}
            </ul>
            <button style={styles.btnSelect} onClick={() => alert('¡Excelente elección! Solicita tu suscripción en tu próxima visita.')}>
              Adquirir Membresía
            </button>
          </div>
        ))}
      </div>

      <p style={styles.backLink} onClick={() => navigate('/')}>
        ← Volver al inicio
      </p>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', backgroundColor: '#141210', padding: '40px 20px', color: '#f5efe6', fontFamily: 'sans-serif', maxWidth: '900px', margin: '0 auto' },
  header: { textAlign: 'center', marginBottom: '50px' },
  title: { color: '#d4af37', fontSize: '2.5rem', margin: 0 },
  subtitle: { color: '#aa8453', fontSize: '1.1rem', marginTop: '10px' },
  grid: { display: 'flex', gap: '30px', flexWrap: 'wrap', justifyContent: 'center' },
  card: { backgroundColor: '#1e1b18', border: '1px solid #3a332d', borderRadius: '4px', padding: '40px', width: '100%', maxWidth: '380px', display: 'flex', flexDirection: 'column', justifyContent: 'between', boxShadow: '0 8px 24px rgba(0,0,0,0.5)', textAlign: 'center' },
  planName: { color: '#d4af37', fontSize: '1.6rem', margin: '0 0 15px 0', letterSpacing: '1px' },
  price: { fontSize: '1.8rem', fontWeight: 'bold', color: '#f5efe6', marginBottom: '30px', borderBottom: '1px solid #3a332d', paddingBottom: '15px' },
  benefitsList: { listStyle: 'none', padding: 0, margin: '0 0 35px 0', textAlign: 'left', flexGrow: 1 },
  benefitItem: { marginBottom: '12px', color: '#e6e1da', fontSize: '0.95rem', lineHeight: '1.4' },
  btnSelect: { width: '100%', backgroundColor: 'transparent', border: '2px solid #d4af37', color: '#d4af37', padding: '12px', fontWeight: 'bold', borderRadius: '4px', cursor: 'pointer', letterSpacing: '1px', transition: '0.3s' },
  backLink: { textAlign: 'center', color: '#8a8175', marginTop: '40px', cursor: 'pointer', textDecoration: 'underline' }
};

