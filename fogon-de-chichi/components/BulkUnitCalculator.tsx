import React, { useState, useMemo } from 'react';
import type { Product } from '../types';

interface BulkUnitCalculatorProps {
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  rate: number;
}

interface CalculationResult {
  unitCost: number;
  sellingPrice: number;
  profit: number;
}

const BulkUnitCalculator: React.FC<BulkUnitCalculatorProps> = ({ onAddProduct, rate }) => {
  const [productName, setProductName] = useState('');
  const [bulkCost, setBulkCost] = useState('');
  const [bulkCostUsd, setBulkCostUsd] = useState('');
  const [unitCount, setUnitCount] = useState('');
  const [margin, setMargin] = useState('');
  const [result, setResult] = useState<CalculationResult | null>(null);
  
  const isRateSet = rate > 0;

  const isFormValidForCalc = useMemo(() => {
    const bulkCostNum = parseFloat(bulkCost);
    const unitCountNum = parseInt(unitCount, 10);
    const marginNum = parseFloat(margin);
    return (
      !isNaN(bulkCostNum) && bulkCostNum > 0 &&
      !isNaN(unitCountNum) && unitCountNum > 0 &&
      !isNaN(marginNum) && marginNum >= 0 && marginNum < 100
    );
  }, [bulkCost, unitCount, margin]);
  
  const handleBulkCostBsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setBulkCost(value);
    setResult(null);
    if (isRateSet && value && !isNaN(parseFloat(value))) {
        const usdValue = parseFloat(value) / rate;
        setBulkCostUsd(usdValue.toFixed(2));
    } else {
        setBulkCostUsd('');
    }
  };

  const handleBulkCostUsdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setBulkCostUsd(value);
    setResult(null);
    if (isRateSet && value && !isNaN(parseFloat(value))) {
        const bsValue = parseFloat(value) * rate;
        setBulkCost(bsValue.toFixed(2));
    } else {
        setBulkCost('');
    }
  };

  const handleCalculate = () => {
    if (!isFormValidForCalc) {
      alert('Por favor, complete los campos de costo, unidades y margen con valores válidos.');
      return;
    }
    const bulkCostNum = parseFloat(bulkCost);
    const unitCountNum = parseInt(unitCount, 10);
    const marginNum = parseFloat(margin);

    const unitCost = bulkCostNum / unitCountNum;
    const sellingPrice = unitCost / (1 - marginNum / 100);
    const profit = sellingPrice - unitCost;

    setResult({ unitCost, sellingPrice, profit });
  };

  const handleAddToList = () => {
    if (!result) {
      alert('Primero debes calcular los valores.');
      return;
    }
    if (!productName.trim()) {
        alert('Por favor, ingresa un nombre para el producto.');
        return;
    }
    if (!isRateSet) {
      alert('Primero establece la tasa del dólar para poder agregar productos a la lista.');
      return;
    }

    onAddProduct({
      name: productName,
      costBs: result.unitCost,
      margin: parseFloat(margin)
    });

    // Reset form
    setProductName('');
    setBulkCost('');
    setBulkCostUsd('');
    setUnitCount('');
    setMargin('');
    setResult(null);
  };
  
  const formatBs = (value: number) => `${value.toFixed(2)}`;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Calculadora de Costo por Unidad</h2>
      
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="bulk-cost" className="block text-sm font-medium text-slate-700 mb-1">
                Costo Bulto (Bs)
              </label>
              <input
                type="number"
                id="bulk-cost"
                value={bulkCost}
                onChange={handleBulkCostBsChange}
                placeholder="Ej: 100"
                className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
             <div>
              <label htmlFor="bulk-cost-usd" className="block text-sm font-medium text-slate-700 mb-1">
                Costo Bulto ($)
              </label>
              <input
                type="number"
                id="bulk-cost-usd"
                value={bulkCostUsd}
                onChange={handleBulkCostUsdChange}
                placeholder="Ej: 2.75"
                disabled={!isRateSet}
                className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-slate-50"
              />
            </div>
        </div>
        <div>
          <label htmlFor="unit-count" className="block text-sm font-medium text-slate-700 mb-1">
            Cantidad de Unidades por Bulto
          </label>
          <input
            type="number"
            id="unit-count"
            value={unitCount}
            onChange={(e) => { setUnitCount(e.target.value); setResult(null); }}
            placeholder="Ej: 12"
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        <div>
          <label htmlFor="bulk-margin" className="block text-sm font-medium text-slate-700 mb-1">
            Margen de Ganancia sobre Venta (%)
          </label>
          <input
            type="number"
            id="bulk-margin"
            value={margin}
            onChange={(e) => { setMargin(e.target.value); setResult(null); }}
            placeholder="Ej: 30"
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        <button
          onClick={handleCalculate}
          disabled={!isFormValidForCalc}
          className="w-full bg-indigo-600 text-white font-bold py-2 px-4 rounded-md hover:bg-indigo-700 transition duration-300 disabled:bg-slate-400 disabled:cursor-not-allowed"
        >
          Calcular y Previsualizar
        </button>

        {result && (
          <div className="mt-4 pt-4 border-t border-slate-200 space-y-4">
             <div className="bg-indigo-50 p-4 rounded-lg space-y-2">
                <h3 className="font-semibold text-slate-800 text-md">Resultado del Cálculo:</h3>
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-slate-600">Costo por Unidad:</span>
                  <span className="font-bold text-slate-900">{formatBs(result.unitCost)} Bs</span>
                </div>
                 <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-slate-600">Ganancia por Unidad:</span>
                  <span className="font-bold text-blue-600">{formatBs(result.profit)} Bs</span>
                </div>
                <div className="flex justify-between items-center text-md">
                  <span className="font-semibold text-slate-700">PVP Sugerido:</span>
                  <span className="font-extrabold text-green-600 text-lg">{formatBs(result.sellingPrice)} Bs</span>
                </div>
            </div>
            <div>
              <label htmlFor="product-name" className="block text-sm font-medium text-slate-700 mb-1">
                Nombre del Producto Individual
              </label>
              <input
                type="text"
                id="product-name"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="Asigna un nombre para la lista"
                className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
              />
            </div>
            <button
                onClick={handleAddToList}
                disabled={!productName.trim() || !isRateSet}
                className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition duration-300 disabled:bg-slate-400 disabled:cursor-not-allowed"
                title={!isRateSet ? "Establece la tasa de cambio primero" : ""}
                >
                Agregar a la Lista de Productos
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BulkUnitCalculator;
