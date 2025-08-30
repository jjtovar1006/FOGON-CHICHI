import React, { useState, useMemo, useCallback } from 'react';
import Header from './components/Header';
import RateSetter from './components/RateSetter';
import CurrentRateDisplay from './components/CurrentRateDisplay';
import Tabs from './components/Tabs';
import IngredientManager from './components/IngredientManager';
import RecipeManager from './components/RecipeManager';
import ResultsViewer from './components/ResultsViewer';
import ProductForm from './components/ProductForm';
import BulkUnitCalculator from './components/BulkUnitCalculator';
import ResultsSummary from './components/ResultsSummary';
import ProductTable from './components/ProductTable';
import CurrencyConverter from './components/CurrencyConverter';
import type { Product, CalculatedProduct, Ingredient, Recipe, CalculatedRecipe } from './types';

// Custom hook for persisting state to localStorage
function useLocalStorage<T>(key: string, initialValue: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };
  return [storedValue, setValue];
}


const App: React.FC = () => {
  const [dollarRate, setDollarRate] = useLocalStorage<number>('sysven_dollarRate', 0);
  
  // State for Simple Products
  const [products, setProducts] = useLocalStorage<Product[]>('sysven_products', []);
  
  // State for Composite Products
  const [ingredients, setIngredients] = useLocalStorage<Ingredient[]>('sysven_ingredients', []);
  const [recipes, setRecipes] = useLocalStorage<Recipe[]>('sysven_recipes', []);
  
  const [activeTab, setActiveTab] = useState('productosSimples');
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);

  const handleSetRate = useCallback((rate: number) => {
    setDollarRate(rate);
  }, [setDollarRate]);
  
  // --- Simple Product Logic ---
  const handleAddProduct = useCallback((productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: new Date().getTime().toString(),
    };
    setProducts(prev => [...prev, newProduct]);
  }, [setProducts]);

  const handleDeleteProduct = useCallback((id: string) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  }, [setProducts]);

  const calculatedProducts: CalculatedProduct[] = useMemo(() => {
    if (dollarRate <= 0) return products.map(p => ({
        ...p, costUsd: 0, sellingPriceBs: 0, sellingPriceUsd: 0, profitBs: 0, profitUsd: 0
    }));

    return products.map(p => {
      const sellingPriceBs = p.margin >= 100 ? p.costBs : p.costBs / (1 - p.margin / 100);
      const profitBs = sellingPriceBs - p.costBs;
      return {
        ...p,
        costUsd: p.costBs / dollarRate,
        sellingPriceBs,
        sellingPriceUsd: sellingPriceBs / dollarRate,
        profitBs,
        profitUsd: profitBs / dollarRate,
      };
    });
  }, [products, dollarRate]);
  
  // --- Composite Product Logic ---
  const handleAddIngredient = useCallback((ingredientData: Omit<Ingredient, 'id' | 'costPerUnit'>) => {
    const newIngredient: Ingredient = {
      ...ingredientData,
      id: new Date().getTime().toString(),
      costPerUnit: ingredientData.purchaseCost / ingredientData.purchaseQuantity,
    };
    setIngredients(prev => [...prev, newIngredient]);
  }, [setIngredients]);

  const handleDeleteIngredient = useCallback((id: string) => {
     if (window.confirm('¿Estás seguro de que deseas eliminar este ingrediente? También se eliminará de todas las recetas.')) {
        setIngredients(prev => prev.filter(ing => ing.id !== id));
        setRecipes(prevRecipes => prevRecipes.map(recipe => ({
            ...recipe,
            ingredients: recipe.ingredients.filter(ing => ing.ingredientId !== id)
        })));
     }
  }, [setIngredients, setRecipes]);

  const handleAddRecipe = useCallback((recipeData: Omit<Recipe, 'id'>) => {
    const newRecipe: Recipe = {
      ...recipeData,
      id: new Date().getTime().toString(),
    };
    setRecipes(prev => [...prev, newRecipe]);
  }, [setRecipes]);

  const handleDeleteRecipe = useCallback((id: string) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta receta?')) {
        setRecipes(prev => prev.filter(r => r.id !== id));
        if (selectedRecipeId === id) {
            setSelectedRecipeId(null);
        }
    }
  }, [setRecipes, selectedRecipeId]);

  const handleSelectRecipeForCalc = useCallback((id: string) => {
      setSelectedRecipeId(id);
      setActiveTab('resultadosReceta');
  }, []);

  const calculatedRecipe: CalculatedRecipe | null = useMemo(() => {
    if (!selectedRecipeId || dollarRate <= 0) return null;

    const recipe = recipes.find(r => r.id === selectedRecipeId);
    if (!recipe) return null;

    let totalCostBs = 0;
    const calculatedIngredients = recipe.ingredients.map(recipeIng => {
      const ingredientInfo = ingredients.find(i => i.id === recipeIng.ingredientId);
      if (!ingredientInfo) return null;
      const costBs = ingredientInfo.costPerUnit * recipeIng.quantity;
      totalCostBs += costBs;
      return {
        name: ingredientInfo.name,
        quantity: recipeIng.quantity,
        unit: ingredientInfo.unit,
        costBs: costBs,
        costUsd: costBs / dollarRate,
      };
    }).filter(Boolean) as CalculatedRecipe['ingredients'];
    
    // CORRECT FORMULA: Selling Price = Cost / (1 - Margin%)
    const sellingPriceBs = recipe.margin >= 100 ? totalCostBs : totalCostBs / (1 - recipe.margin / 100);
    const profitBs = sellingPriceBs - totalCostBs;

    return {
      id: recipe.id,
      name: recipe.name,
      margin: recipe.margin,
      ingredients: calculatedIngredients,
      totalCostBs,
      totalCostUsd: totalCostBs / dollarRate,
      sellingPriceBs,
      sellingPriceUsd: sellingPriceBs / dollarRate,
      profitBs,
      profitUsd: profitBs / dollarRate,
    };
  }, [selectedRecipeId, recipes, ingredients, dollarRate]);


  const TABS = [
    { id: 'productosSimples', label: 'Productos Simples' },
    { id: 'ingredientes', label: 'Ingredientes' },
    { id: 'recetas', label: 'Recetas' },
    { id: 'resultadosReceta', label: 'Resultados de Receta' }
  ];

  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
      <Header />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <RateSetter onSetRate={handleSetRate} />
          <CurrentRateDisplay rate={dollarRate} />
      </div>
      
      <div className="mb-6">
        <Tabs tabs={TABS} activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      <div className="tab-content mt-6">
        {activeTab === 'productosSimples' && (
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
             <div className="lg:col-span-1 space-y-6">
               <ProductForm onAddProduct={handleAddProduct} rate={dollarRate} />
               <BulkUnitCalculator onAddProduct={handleAddProduct} rate={dollarRate} />
               <CurrencyConverter rate={dollarRate} isRateSet={dollarRate > 0} />
             </div>
             <div className="lg:col-span-2 space-y-6">
               <ResultsSummary products={calculatedProducts} />
               <ProductTable products={calculatedProducts} onDeleteProduct={handleDeleteProduct} />
             </div>
           </div>
        )}
        {activeTab === 'ingredientes' && (
            <IngredientManager 
                ingredients={ingredients} 
                onAddIngredient={handleAddIngredient}
                onDeleteIngredient={handleDeleteIngredient}
            />
        )}
        {activeTab === 'recetas' && (
            <RecipeManager 
                recipes={recipes}
                ingredients={ingredients}
                onAddRecipe={handleAddRecipe}
                onDeleteRecipe={handleDeleteRecipe}
                onSelectRecipe={handleSelectRecipeForCalc}
                isRateSet={dollarRate > 0}
            />
        )}
        {activeTab === 'resultadosReceta' && (
            <ResultsViewer calculatedRecipe={calculatedRecipe} />
        )}
      </div>
    </div>
  );
};

export default App;
