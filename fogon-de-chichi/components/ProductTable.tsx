import React from 'react';
import type { CalculatedProduct } from '../types';

interface ProductTableProps {
  products: CalculatedProduct[];
  onDeleteProduct: (id: string) => void;
}

const ProductTable: React.FC<ProductTableProps> = ({ products, onDeleteProduct }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Historial de Productos</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-slate-500">
          <thead className="text-xs text-slate-700 uppercase bg-slate-100">
            <tr>
              <th scope="col" className="px-6 py-3">Producto</th>
              <th scope="col" className="px-6 py-3">Costo (Bs)</th>
              <th scope="col" className="px-6 py-3">Costo ($)</th>
              <th scope="col" className="px-6 py-3">Margen (%)</th>
              <th scope="col" className="px-6 py-3">P. Venta (Bs)</th>
              <th scope="col" className="px-6 py-3">P. Venta ($)</th>
              <th scope="col" className="px-6 py-3">Ganancia (Bs)</th>
              <th scope="col" className="px-6 py-3">Ganancia ($)</th>
              <th scope="col" className="px-6 py-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr className="bg-white border-b">
                <td colSpan={9} className="px-6 py-4 text-center text-slate-500">
                  No hay productos registrados.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="bg-white border-b hover:bg-slate-50">
                  <th scope="row" className="px-6 py-4 font-medium text-slate-900 whitespace-nowrap">
                    {product.name}
                  </th>
                  <td className="px-6 py-4">{product.costBs.toFixed(2)}</td>
                  <td className="px-6 py-4">{product.costUsd.toFixed(2)}</td>
                  <td className="px-6 py-4">{product.margin.toFixed(1)}%</td>
                  <td className="px-6 py-4 font-semibold text-green-600">{product.sellingPriceBs.toFixed(2)}</td>
                  <td className="px-6 py-4 font-semibold text-green-600">{product.sellingPriceUsd.toFixed(2)}</td>
                  <td className="px-6 py-4 font-semibold text-blue-600">{product.profitBs.toFixed(2)}</td>
                  <td className="px-6 py-4 font-semibold text-blue-600">{product.profitUsd.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <button onClick={() => onDeleteProduct(product.id)} className="btn-danger-small">
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductTable;