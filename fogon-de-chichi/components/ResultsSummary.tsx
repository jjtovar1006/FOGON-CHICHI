import React from 'react';
import type { CalculatedProduct } from '../types';

interface ResultsSummaryProps {
  products: CalculatedProduct[];
}

const ResultsSummary: React.FC<ResultsSummaryProps> = ({ products }) => {
  if (products.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Resultados de Cálculos</h2>
        <div className="bg-slate-100 p-4 rounded-md text-slate-600">
          Ingresa los datos de tus productos para ver los cálculos aquí.
        </div>
      </div>
    );
  }

  const totalCostBs = products.reduce((sum, p) => sum + p.costBs, 0);
  const totalCostUsd = products.reduce((sum, p) => sum + p.costUsd, 0);
  const totalSaleBs = products.reduce((sum, p) => sum + p.sellingPriceBs, 0);
  const totalSaleUsd = products.reduce((sum, p) => sum + p.sellingPriceUsd, 0);
  const totalProfitBs = products.reduce((sum, p) => sum + p.profitBs, 0);
  const totalProfitUsd = products.reduce((sum, p) => sum + p.profitUsd, 0);
  const averageMargin = totalSaleBs > 0 ? (totalProfitBs / totalSaleBs) * 100 : 0;

  const formatBs = (value: number) => `${value.toFixed(2)} Bs`;
  const formatUsd = (value: number) => `$${value.toFixed(2)}`;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Resumen General</h2>
      <div className="bg-slate-50 p-4 rounded-lg space-y-3">
        <div className="flex justify-between items-center">
          <span className="font-semibold text-slate-700">Total Costo:</span>
          <span className="font-bold text-slate-900">{formatBs(totalCostBs)} ({formatUsd(totalCostUsd)})</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-semibold text-slate-700">Total Venta:</span>
          <span className="font-bold text-green-600">{formatBs(totalSaleBs)} ({formatUsd(totalSaleUsd)})</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-semibold text-slate-700">Ganancia Total:</span>
          <span className="font-bold text-blue-600">{formatBs(totalProfitBs)} ({formatUsd(totalProfitUsd)})</span>
        </div>
        <hr className="border-slate-200" />
        <div className="flex justify-between items-center">
          <span className="font-semibold text-slate-700">Margen Promedio sobre Venta:</span>
          <span className="font-bold text-slate-900">{averageMargin.toFixed(1)}%</span>
        </div>
      </div>
    </div>
  );
};

export default ResultsSummary;