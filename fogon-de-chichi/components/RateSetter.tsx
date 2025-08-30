
import React, { useState } from 'react';

interface RateSetterProps {
  onSetRate: (rate: number) => void;
}

const RateSetter: React.FC<RateSetterProps> = ({ onSetRate }) => {
  const [rateInput, setRateInput] = useState<string>('');

  const handleSetRate = () => {
    const rate = parseFloat(rateInput);
    if (!isNaN(rate) && rate > 0) {
      onSetRate(rate);
      setRateInput('');
    } else {
      alert('Por favor ingresa una tasa válida mayor a cero.');
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Configurar Tasa del Dólar</h2>
      <div className="mb-4">
        <label htmlFor="tasa-dolar" className="block text-sm font-medium text-slate-700 mb-1">
          Tasa de cambio (Bs. por $1)
        </label>
        <input
          type="number"
          id="tasa-dolar"
          value={rateInput}
          onChange={(e) => setRateInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSetRate()}
          step="0.01"
          min="0"
          placeholder="Ej: 36.50"
          className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      <button
        onClick={handleSetRate}
        className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
      >
        Establecer Tasa
      </button>
    </div>
  );
};

export default RateSetter;
