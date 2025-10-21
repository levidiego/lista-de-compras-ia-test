'use client';

import { useState, useEffect } from 'react';
import ShoppingItem from './ShoppingItem';
import AddItemForm from './AddItemForm';

export interface Item {
  id: string;
  name: string;
  quantity: string;
  checked: boolean;
}

export default function ShoppingList() {
  const [items, setItems] = useState<Item[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Carregar itens do localStorage ao montar o componente
  useEffect(() => {
    const savedItems = localStorage.getItem('shoppingList');
    if (savedItems) {
      try {
        setItems(JSON.parse(savedItems));
      } catch (error) {
        console.error('Erro ao carregar itens:', error);
      }
    }
    setIsLoading(false);
  }, []);

  // Salvar itens no localStorage sempre que a lista mudar
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('shoppingList', JSON.stringify(items));
    }
  }, [items, isLoading]);

  const addItem = (name: string, quantity: string) => {
    const newItem: Item = {
      id: Date.now().toString(),
      name,
      quantity,
      checked: false,
    };
    setItems([...items, newItem]);
  };

  const toggleItem = (id: string) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const deleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const editItem = (id: string, name: string, quantity: string) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, name, quantity } : item
      )
    );
  };

  const clearCompleted = () => {
    setItems(items.filter((item) => !item.checked));
  };

  const clearAll = () => {
    if (confirm('Tem certeza que deseja limpar toda a lista?')) {
      setItems([]);
    }
  };

  const uncheckedCount = items.filter((item) => !item.checked).length;
  const checkedCount = items.filter((item) => item.checked).length;

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6">
        <p className="text-center text-gray-500 dark:text-gray-400">
          Carregando...
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6">
      <AddItemForm onAdd={addItem} />

      {items.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Sua lista está vazia
          </p>
          <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
            Adicione itens usando o formulário acima
          </p>
        </div>
      ) : (
        <>
          <div className="mb-4 flex items-center justify-between text-sm text-gray-600 dark:text-gray-300">
            <span>
              {uncheckedCount} {uncheckedCount === 1 ? 'item' : 'itens'} pendente{uncheckedCount !== 1 ? 's' : ''}
            </span>
            {checkedCount > 0 && (
              <span className="text-green-600 dark:text-green-400">
                {checkedCount} {checkedCount === 1 ? 'item' : 'itens'} comprado{checkedCount !== 1 ? 's' : ''}
              </span>
            )}
          </div>

          <div className="space-y-2 mb-4">
            {items.map((item) => (
              <ShoppingItem
                key={item.id}
                item={item}
                onToggle={toggleItem}
                onDelete={deleteItem}
                onEdit={editItem}
              />
            ))}
          </div>

          <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
            {checkedCount > 0 && (
              <button
                onClick={clearCompleted}
                className="flex-1 px-4 py-2 text-sm font-medium text-orange-700 bg-orange-100 hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:hover:bg-orange-900/50 rounded-lg transition-colors"
              >
                Limpar Comprados
              </button>
            )}
            <button
              onClick={clearAll}
              className="flex-1 px-4 py-2 text-sm font-medium text-red-700 bg-red-100 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300 dark:hover:bg-red-900/50 rounded-lg transition-colors"
            >
              Limpar Tudo
            </button>
          </div>
        </>
      )}
    </div>
  );
}
