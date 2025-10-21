'use client';

import { useState, useEffect } from 'react';
import ShoppingList from '@/components/ShoppingList';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            🛒 Lista de Compras
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Organize suas compras de forma simples e prática
          </p>
        </div>
        <ShoppingList />
      </div>
    </main>
  );
}
