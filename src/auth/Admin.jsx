import React, { useState } from 'react';

export default function Admin() {
  // Lista inicial de cortes de prueba para ver reflejado el estado
  const [cortes, setCortes] = useState([
    { id: 1, cliente: "Juan Grisales", servicio: "Corte de Autor", valor: 30000, hora: "14:30" },
    { id: 2, cliente: "Andrés Restrepo", servicio: "Combo Cósmico", valor: 45000, hora: "15:45" }
  ]);

  // Formulario reactivo
  const [cliente, setCliente] = useState('');
  const [valor, setValor] = useState('');
  const [servicio, setServicio] = useState('Corte de Autor');

  const registrarServicio = (e) => {
    e.preventDefault();
    if (!cliente || !valor) return;

    const nuevoRegistro = {
      id: Date.now(),
      cliente,
      servicio,
      valor: parseInt(valor),
      hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Inserta el nuevo corte al principio de la lista
    setCortes([nuevoRegistro, ...cortes]);
    
    // Limpiar formulario
    setCliente('');
    setValor('');
  };

  // Cálculos automáticos del Dashboard
  const cantidadCortes = cortes.length;
  const dineroCaja = cortes.reduce((total, item) => total + item.valor, 0);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Panel Administrativo — Cósmicos Club</h1>
      
      {/* Tarjetas de Indicadores */}
      <div style={styles.metricsContainer}>
        <div style={styles.metricCard}>
          <h3>Cortes del Día</h3>
          <p style={styles.metricNumber}>{cantidadCortes}</p>
        </div>
        <div style={styles.metricCard}>
          <h3>Caja Diaria</h3>
          <p style={styles.metricNumber}>${dineroCaja.toLocaleString()}</p>
        </div>
      </div>

      {/* Formulario de registro express */}
      <div style={styles.formWrapper}>
        <h3 style={{ color: '#d4af37', marginTop: 0, marginBottom: '20px' }}>Registrar Servicio Prestado</h3>
        <form onSubmit={registrarServicio} style={styles.form}>
          <input 
            type="text" 
            placeholder="Nombre del cliente" 
            value={cliente} 
            onChange={e => setCliente(e.target.value)} 
            style={styles.input}
          />
          <select value={servicio} onChange={e => setServicio(e.target.value)} style={styles.input}>
            <option value="Corte de Autor">Corte de Autor</option>
            <option value="Barba Ritual">Barba Ritual</option>
            <option value="Combo Cósmico">Combo Cósmico</option>
          </select>
          <input 
            type="number" 
            placeholder="Valor cobrar ($)" 
            value={valor} 
            onChange={e => setValor(e.target.value)} 
            style={styles.input}
          />
          <button type="submit" style={styles.btnSubmit}>Guardar Registro</button>
        </form>
      </div>

      {/* Tabla del histórico del día */}
      <h3 style={{ color: '#aa8453', marginBottom: '15px' }}>Historial de Trabajo de Hoy</h3>
      <table style={styles.table}>
        <thead>
          <tr style={{ backgroundColor: '#1e1b18' }}>
            <th style={styles.th}>Hora</th>
            <th style={styles.th}>Cliente</th>
            <th style={styles.th}>Servicio</th>
            <th style={styles.th}>Valor Total</th>
          </tr>
        </thead>
        <tbody>
          {cortes.map((c) => (
            <tr key={c.id} style={styles.trRow}>
              <td style={styles.td}>{c.hora}</td>
              <td style={styles.td}>{c.cliente}</td>
              <td style={styles.td}>{c.servicio}</td>
              <td style={styles.td}>${c.valor.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: { padding: '40px', backgroundColor: '#141210', minHeight: '100vh', color: '#fff', fontFamily: 'sans-serif' },
  title: { color: '#d4af37', fontSize: '1.8rem', borderBottom: '1px solid #3a332d', paddingBottom: '15px', margin: 0 },
  metricsContainer: { display: 'flex', gap: '20px', margin: '30px 0' },
  metricCard: { flex: 1, backgroundColor: '#1e1b18', border: '1px solid #d4af37', padding: '20px', borderRadius: '4px', textAlign: 'center' },
  metricNumber: { fontSize: '2.5rem', fontWeight: 'bold', color: '#d4af37', margin: '10px 0 0 0' },
  formWrapper: { backgroundColor: '#1e1b18', padding: '25px', borderRadius: '4px', marginBottom: '45px', border: '1px solid #3a332d' },
  form: { display: 'flex', gap: '15px', flexWrap: 'wrap' },
  input: { flex: 1, minWidth: '180px', padding: '12px', backgroundColor: '#2b2622', border: '1px solid #3a332d', color: '#fff', borderRadius: '4px', fontSize: '1rem' },
  btnSubmit: { backgroundColor: '#d4af37', color: '#141210', padding: '12px 25px', border: 'none', fontWeight: 'bold', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '10px' },
  th: { textAlign: 'left', padding: '15px', color: '#d4af37', borderBottom: '2px solid #d4af37', fontWeight: '600' },
  td: { padding: '15px', borderBottom: '1px solid #3a332d', color: '#e6e1da' },
  trRow: { transition: '0.2s', ':hover': { backgroundColor: '#1e1b18' } }
};