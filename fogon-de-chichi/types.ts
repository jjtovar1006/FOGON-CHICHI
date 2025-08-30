export interface Ingredient {
  id: string;
  name: string;
  purchaseCost: number; // Cost of the bulk purchase
  purchaseQuantity: number; // How many units/grams/etc. were purchased
  unit: string; // e.g., 'unidades', 'gramos', 'ml'
  costPerUnit: number; // Calculated: purchaseCost / purchaseQuantity
}

export interface RecipeIngredient {
  ingredientId: string; // Reference to an Ingredient
  quantity: number; // How much of the ingredient is used in the recipe
}

export interface Recipe {
  id: string;
  name: string;
  ingredients: RecipeIngredient[];
  margin: number; // Desired profit margin in percent
}

export interface CalculatedRecipeIngredient {
  name: string;
  quantity: number;
  unit: string;
  costBs: number;
  costUsd: number;
}

export interface CalculatedRecipe {
  id: string;
  name: string;
  margin: number;
  ingredients: CalculatedRecipeIngredient[];
  totalCostBs: number;
  totalCostUsd: number;
  sellingPriceBs: number;
  sellingPriceUsd: number;
  profitBs: number;
  profitUsd: number;
}

// FIX: Add missing Product and CalculatedProduct interfaces to resolve import errors.
export interface Product {
  id: string;
  name: string;
  costBs: number;
  margin: number;
}

export interface CalculatedProduct {
  id: string;
  name: string;
  costBs: number;
  costUsd: number;
  margin: number;
  sellingPriceBs: number;
  sellingPriceUsd: number;
  profitBs: number;
  profitUsd: number;
}
