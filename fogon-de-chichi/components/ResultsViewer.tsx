import React from 'react';
import type { CalculatedRecipe } from '../types';

interface ResultsViewerProps {
  calculatedRecipe: CalculatedRecipe | null;
}

const ResultsViewer: React.FC<ResultsViewerProps> = ({ calculatedRecipe }) => {
  if (!calculatedRecipe) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md text-center">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Resultados de Cálculos</h2>
        <p className="text-slate-500">
          Selecciona una receta desde la pestaña "Gestión de Recetas" y presiona "Calcular" para ver los detalles aquí.
        </p>
         <p className="text-slate-400 mt-2 text-sm">Asegúrate de haber establecido la tasa de cambio del día.</p>
      </div>
    );
  }

  const {
    name,
    ingredients,
    totalCostBs,
    totalCostUsd,
    sellingPriceBs,
    sellingPriceUsd,
    profitBs,
    profitUsd,
    margin
  } = calculatedRecipe;
  
  const formatBs = (value: number) => `${value.toFixed(2)} Bs`;
  const formatUsd = (value: number) => `$${value.toFixed(2)}`;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Resultados para: <span className="text-blue-600">{name}</span></h2>
      <p className="text-slate-600 mb-6">Cálculos basados en la tasa de cambio actual.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-bold text-slate-800 mb-3">Resumen Financiero</h3>
            <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-slate-600">Costo Total:</span> <span className="font-semibold">{formatBs(totalCostBs)} ({formatUsd(totalCostUsd)})</span></div>
                <div className="flex justify-between"><span className="text-slate-600">Margen Aplicado:</span> <span className="font-semibold">{margin}%</span></div>
                 <hr className="my-1 border-blue-100"/>
                <div className="flex justify-between"><span className="text-slate-600 font-bold">P.V.P Sugerido:</span> <span className="font-extrabold text-green-600 text-base">{formatBs(sellingPriceBs)} ({formatUsd(sellingPriceUsd)})</span></div>
                <div className="flex justify-between"><span className="text-slate-600 font-bold">Ganancia por Venta:</span> <span className="font-extrabold text-blue-600 text-base">{formatBs(profitBs)} ({formatUsd(profitUsd)})</span></div>
            </div>
        </div>
        <div className="bg-slate-50 p-4 rounded-lg">
            <h3 className="font-bold text-slate-800 mb-3">Desglose de Costos por Ingrediente</h3>
            <div className="max-h-48 overflow-y-auto space-y-2 text-sm">
            {ingredients.map((ing, index) => (
                <div key={index} className="flex justify-between p-2 bg-white rounded-md shadow-sm">
                    <div>
                        <span className="font-medium text-slate-800">{ing.name}</span>
                        <span className="text-slate-500 ml-2">({ing.quantity} {ing.unit})</span>
                    </div>
                    <span className="font-semibold text-slate-700">{formatBs(ing.costBs)}</span>
                </div>
            ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsViewer;
