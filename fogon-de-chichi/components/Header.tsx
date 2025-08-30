import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-slate-800 to-slate-900 text-white p-6 rounded-lg shadow-lg mb-6">
      <h1 className="text-3xl font-bold">SysVen - Gestor de Productos Compuestos</h1>
      <p className="text-slate-300 mt-1">Calcula costos de recetas en la economía venezolana</p>
    </header>
  );
};

export default Header;
