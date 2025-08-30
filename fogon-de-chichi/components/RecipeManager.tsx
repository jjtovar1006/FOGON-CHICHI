import React, { useState } from 'react';
import type { Recipe, Ingredient, RecipeIngredient } from '../types';

interface RecipeManagerProps {
  recipes: Recipe[];
  ingredients: Ingredient[];
  onAddRecipe: (recipe: Omit<Recipe, 'id'>) => void;
  onDeleteRecipe: (id: string) => void;
  onSelectRecipe: (id: string) => void;
  isRateSet: boolean;
}

const RecipeManager: React.FC<RecipeManagerProps> = ({ recipes, ingredients, onAddRecipe, onDeleteRecipe, onSelectRecipe, isRateSet }) => {
  const [recipeName, setRecipeName] = useState('');
  const [margin, setMargin] = useState('');
  const [currentIngredients, setCurrentIngredients] = useState<RecipeIngredient[]>([]);
  
  const [selectedIngredientId, setSelectedIngredientId] = useState<string>(ingredients[0]?.id || '');
  const [quantity, setQuantity] = useState('');

  const handleAddIngredientToRecipe = () => {
    const qtyNum = parseFloat(quantity);
    if (selectedIngredientId && !isNaN(qtyNum) && qtyNum > 0) {
      // Check if ingredient is already in the list to avoid duplicates
      if (currentIngredients.find(ing => ing.ingredientId === selectedIngredientId)) {
          alert('Este ingrediente ya está en la receta.');
          return;
      }
      setCurrentIngredients(prev => [...prev, { ingredientId: selectedIngredientId, quantity: qtyNum }]);
      setQuantity('');
    } else {
        alert('Selecciona un ingrediente y una cantidad válida.');
    }
  };
  
  const handleRemoveIngredientFromRecipe = (ingredientId: string) => {
      setCurrentIngredients(prev => prev.filter(ing => ing.ingredientId !== ingredientId));
  }

  const handleSubmitRecipe = (e: React.FormEvent) => {
    e.preventDefault();
    const marginNum = parseFloat(margin);
    if (recipeName.trim() && currentIngredients.length > 0 && !isNaN(marginNum) && marginNum >= 0) {
      onAddRecipe({ name: recipeName, ingredients: currentIngredients, margin: marginNum });
      setRecipeName('');
      setMargin('');
      setCurrentIngredients([]);
    } else {
      alert('Completa el nombre, el margen y agrega al menos un ingrediente.');
    }
  };
  
  const getIngredientName = (id: string) => ingredients.find(i => i.id === id)?.name || 'Desconocido';
  const getIngredientUnit = (id: string) => ingredients.find(i => i.id === id)?.unit || '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Crear Nueva Receta</h2>
        <form onSubmit={handleSubmitRecipe} className="space-y-4">
          <div>
            <label htmlFor="nombre-receta" className="block text-sm font-medium text-slate-700 mb-1">Nombre de la Receta</label>
            <input type="text" id="nombre-receta" value={recipeName} onChange={e => setRecipeName(e.target.value)} placeholder="Ej: Perro Caliente Especial" className="w-full input"/>
          </div>

          <div className="p-4 border border-slate-200 rounded-lg">
            <h3 className="font-semibold text-slate-800 mb-2">Añadir Ingredientes a la Receta</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
              <div className="sm:col-span-2">
                <label htmlFor="select-ingrediente" className="block text-sm font-medium text-slate-700 mb-1">Ingrediente</label>
                <select id="select-ingrediente" value={selectedIngredientId} onChange={e => setSelectedIngredientId(e.target.value)} className="w-full input" disabled={ingredients.length === 0}>
                   {ingredients.length > 0 ? ingredients.map(ing => (
                    <option key={ing.id} value={ing.id}>{ing.name}</option>
                  )) : <option>No hay ingredientes</option>}
                </select>
              </div>
              <div>
                <label htmlFor="cantidad-utilizada" className="block text-sm font-medium text-slate-700 mb-1">Cantidad</label>
                <input type="number" id="cantidad-utilizada" value={quantity} onChange={e => setQuantity(e.target.value)} placeholder="Ej: 1" className="w-full input"/>
              </div>
            </div>
             <button type="button" onClick={handleAddIngredientToRecipe} className="w-full btn-secondary mt-3">Añadir a Receta</button>
          </div>

          <div>
             <h3 className="font-semibold text-slate-800 mb-2">Ingredientes de la Receta Actual</h3>
             <div className="space-y-2 max-h-40 overflow-y-auto p-2 bg-slate-50 rounded-md">
                {currentIngredients.length === 0 ? <p className="text-slate-500 text-sm">Añade ingredientes arriba.</p> :
                 currentIngredients.map(ing => (
                     <div key={ing.ingredientId} className="flex justify-between items-center text-sm p-2 bg-white rounded shadow-sm">
                         <span>{getIngredientName(ing.ingredientId)} - <span className="font-semibold">{ing.quantity} {getIngredientUnit(ing.ingredientId)}</span></span>
                         <button type="button" onClick={() => handleRemoveIngredientFromRecipe(ing.ingredientId)} className="text-red-500 hover:text-red-700">&times;</button>
                     </div>
                 ))
                }
             </div>
          </div>

          <div>
            <label htmlFor="margen-receta" className="block text-sm font-medium text-slate-700 mb-1">Margen de Ganancia (%)</label>
            <input type="number" id="margen-receta" value={margin} onChange={e => setMargin(e.target.value)} placeholder="Ej: 50" className="w-full input"/>
          </div>

          <button type="submit" className="w-full btn-success">Guardar Receta</button>
        </form>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Recetas Guardadas</h2>
        <div className="max-h-96 overflow-y-auto space-y-3">
            {recipes.length === 0 ? <p className="text-slate-500">No hay recetas guardadas.</p> :
            recipes.map(rec => (
                <div key={rec.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <p className="font-bold text-slate-800">{rec.name}</p>
                    <p className="text-sm text-slate-600">{rec.ingredients.length} ingrediente(s) | Margen: {rec.margin}%</p>
                    <div className="flex gap-2 mt-2">
                        <button onClick={() => onSelectRecipe(rec.id)} className="btn-primary-small" disabled={!isRateSet} title={!isRateSet ? "Establece la tasa primero" : "Calcular Resultados"}>Calcular</button>
                        <button onClick={() => onDeleteRecipe(rec.id)} className="btn-danger-small">Eliminar</button>
                    </div>
                </div>
            ))
            }
        </div>
      </div>
    </div>
  );
};

export default RecipeManager;
