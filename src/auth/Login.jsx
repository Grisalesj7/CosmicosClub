import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Por ahora, una validación simulada para que puedas entrar al Dashboard
    if (email === 'admin@cosmicos.com' && password === '123456') {
      navigate('/admin');
    } else {
      alert('Credenciales de prueba: admin@cosmicos.com y 123456');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginCard}>
        <h2 style={styles.title}>CÓSMICOS CLUB</h2>
        <p style={styles.subtitle}>Acceso Administrativo</p>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Correo Electrónico</label>
            <input 
              type="email" 
              placeholder="admin@cosmicos.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Contraseña</label>
            <input 
              type="password" 
              placeholder="******"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <button type="submit" style={styles.button}>
            INGRESAR Al PANEL
          </button>
        </form>
        
        <p style={styles.backLink} onClick={() => navigate('/')}>
          ← Volver a la Landing
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', backgroundColor: '#141210', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', fontFamily: 'sans-serif' },
  loginCard: { backgroundColor: '#1e1b18', border: '1px solid #3a332d', padding: '40px', borderRadius: '4px', width: '100%', maxWidth: '400px', boxShadow: '0 8px 24px rgba(0,0,0,0.6)', textAlign: 'center' },
  title: { color: '#d4af37', margin: 0, fontSize: '2rem', letterSpacing: '2px', fontWeight: 'bold' },
  subtitle: { color: '#aa8453', margin: '5px 0 30px 0', fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase' },
  form: { textAlign: 'left' },
  inputGroup: { marginBottom: '20px' },
  label: { display: 'block', color: '#aa8453', marginBottom: '8px', fontSize: '0.85rem', fontWeight: '600' },
  input: { width: '100%', padding: '12px', backgroundColor: '#2b2622', border: '1px solid #3a332d', color: '#fff', borderRadius: '4px', boxSizing: 'border-box', fontSize: '1rem' },
  button: { width: '100%', backgroundColor: '#d4af37', color: '#141210', padding: '14px', border: 'none', fontWeight: 'bold', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', marginTop: '10px', letterSpacing: '1px' },
  backLink: { color: '#8a8175', marginTop: '25px', fontSize: '0.9rem', cursor: 'pointer', textDecoration: 'underline', display: 'inline-block' }
};