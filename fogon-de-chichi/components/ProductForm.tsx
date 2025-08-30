import React, { useState, useMemo } from 'react';
import type { Product } from '../types';

interface ProductFormProps {
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  rate: number;
}

const ProductForm: React.FC<ProductFormProps> = ({ onAddProduct, rate }) => {
  const [name, setName] = useState('');
  const [costBs, setCostBs] = useState('');
  const [costUsd, setCostUsd] = useState('');
  const [margin, setMargin] = useState('');
  const isRateSet = rate > 0;

  const isFormValid = useMemo(() => {
    const costBsNum = parseFloat(costBs);
    const marginNum = parseFloat(margin);
    return (
      name.trim() !== '' &&
      !isNaN(costBsNum) &&
      costBsNum > 0 &&
      !isNaN(marginNum) &&
      marginNum >= 0 &&
      marginNum < 100
    );
  }, [name, costBs, margin]);

  const handleCostBsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCostBs(value);

    if (isRateSet && value && !isNaN(parseFloat(value))) {
      const usdValue = parseFloat(value) / rate;
      setCostUsd(usdValue.toFixed(2));
    } else {
      setCostUsd('');
    }
  };

  const handleCostUsdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCostUsd(value);

    if (isRateSet && value && !isNaN(parseFloat(value))) {
      const bsValue = parseFloat(value) * rate;
      setCostBs(bsValue.toFixed(2));
    } else {
      setCostBs('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isRateSet) {
      alert('Primero establece la tasa del dólar.');
      return;
    }

    if (!isFormValid) {
      alert('Por favor completa todos los campos con valores válidos (el margen debe ser inferior al 100%).');
      return;
    }

    const costBsNum = parseFloat(costBs);
    const marginNum = parseFloat(margin);

    onAddProduct({ name, costBs: costBsNum, margin: marginNum });
    setName('');
    setCostBs('');
    setCostUsd('');
    setMargin('');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Registrar Producto/Servicio</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="nombre-producto" className="block text-sm font-medium text-slate-700 mb-1">
            Nombre
          </label>
          <input
            type="text"
            id="nombre-producto"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nombre del producto o servicio"
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="costo-bs" className="block text-sm font-medium text-slate-700 mb-1">
              Costo en Bs
            </label>
            <input
              type="number"
              id="costo-bs"
              value={costBs}
              onChange={handleCostBsChange}
              step="0.01"
              min="0.01"
              placeholder="0.00"
              className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label htmlFor="costo-usd" className="block text-sm font-medium text-slate-700 mb-1">
              Costo en $
            </label>
            <input
              type="number"
              id="costo-usd"
              value={costUsd}
              onChange={handleCostUsdChange}
              step="0.01"
              min="0.01"
              placeholder="0.00"
              disabled={!isRateSet}
              className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-slate-50"
            />
          </div>
        </div>
        <div className="mb-4">
          <label htmlFor="margen-ganancia" className="block text-sm font-medium text-slate-700 mb-1">
            Margen de Ganancia sobre Venta (%)
          </label>
          <input
            type="number"
            id="margen-ganancia"
            value={margin}
            onChange={(e) => setMargin(e.target.value)}
            step="0.1"
            min="0"
            max="99.9"
            placeholder="Ej: 30"
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition duration-300 disabled:bg-slate-400 disabled:cursor-not-allowed"
          disabled={!isRateSet || !isFormValid}
        >
          Agregar Producto
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
