import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Informacion from './views/Informacion';
import Agenda from './views/Agenda';
import Membresia from './views/Membresia';
import Servicios from './views/Servicios';
import Login from './auth/Login';
import Register from './auth/Register';
import Admin from './auth/Admin';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Informacion />} />
        <Route path="/agenda" element={<Agenda />} />
        <Route path="/membresia" element={<Membresia />} />
        <Route path="/servicios" element={<Servicios />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Admin />} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;