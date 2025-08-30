import React, { useState } from 'react';
import type { Ingredient } from '../types';

interface IngredientManagerProps {
  ingredients: Ingredient[];
  onAddIngredient: (ingredient: Omit<Ingredient, 'id' | 'costPerUnit'>) => void;
  onDeleteIngredient: (id: string) => void;
}

const IngredientManager: React.FC<IngredientManagerProps> = ({ ingredients, onAddIngredient, onDeleteIngredient }) => {
  const [name, setName] = useState('');
  const [purchaseCost, setPurchaseCost] = useState('');
  const [purchaseQuantity, setPurchaseQuantity] = useState('');
  const [unit, setUnit] = useState('unidades');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const costNum = parseFloat(purchaseCost);
    const quantityNum = parseFloat(purchaseQuantity);

    if (name.trim() && !isNaN(costNum) && costNum > 0 && !isNaN(quantityNum) && quantityNum > 0) {
      onAddIngredient({ name, purchaseCost: costNum, purchaseQuantity: quantityNum, unit });
      setName('');
      setPurchaseCost('');
      setPurchaseQuantity('');
      setUnit('unidades');
    } else {
      alert('Por favor completa todos los campos con valores válidos.');
    }
  };

  const UNITS = [
    { value: 'unidades', label: 'Unidades' },
    { value: 'gramos', label: 'Gramos' },
    { value: 'kg', label: 'Kilogramos' },
    { value: 'litros', label: 'Litros' },
    { value: 'ml', label: 'Mililitros' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Agregar Nuevo Ingrediente</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="nombre-ingrediente" className="block text-sm font-medium text-slate-700 mb-1">Nombre del Ingrediente</label>
            <input type="text" id="nombre-ingrediente" value={name} onChange={e => setName(e.target.value)} placeholder="Ej: Salchichas" className="w-full input"/>
          </div>
          <div>
            <label htmlFor="costo-ingrediente" className="block text-sm font-medium text-slate-700 mb-1">Costo Total de Compra (Bs)</label>
            <input type="number" id="costo-ingrediente" value={purchaseCost} onChange={e => setPurchaseCost(e.target.value)} placeholder="Ej: 150" className="w-full input"/>
          </div>
          <div>
            <label htmlFor="cantidad-total" className="block text-sm font-medium text-slate-700 mb-1">Cantidad Total Comprada</label>
            <input type="number" id="cantidad-total" value={purchaseQuantity} onChange={e => setPurchaseQuantity(e.target.value)} placeholder="Ej: 50" className="w-full input"/>
          </div>
          <div>
            <label htmlFor="unidad-medida" className="block text-sm font-medium text-slate-700 mb-1">Unidad de Medida</label>
            <select id="unidad-medida" value={unit} onChange={e => setUnit(e.target.value)} className="w-full input">
              {UNITS.map(u => <option key={u.value} value={u.value}>{u.label}</option>)}
            </select>
          </div>
          <button type="submit" className="w-full btn-success">Agregar Ingrediente</button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Ingredientes Registrados</h2>
        <div className="max-h-96 overflow-y-auto space-y-3">
          {ingredients.length === 0 ? (
            <p className="text-slate-500">No hay ingredientes registrados.</p>
          ) : (
            ingredients.map(ing => (
              <div key={ing.id} className="p-3 bg-slate-50 rounded-md border border-slate-200 flex justify-between items-center">
                <div>
                  <p className="font-bold text-slate-800">{ing.name}</p>
                  <p className="text-sm text-slate-600">
                    Costo unitario: <span className="font-semibold">{ing.costPerUnit.toFixed(3)} Bs</span> por {ing.unit.replace(/s$/, '')}
                  </p>
                </div>
                <button onClick={() => onDeleteIngredient(ing.id)} className="text-red-500 hover:text-red-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default IngredientManager;
