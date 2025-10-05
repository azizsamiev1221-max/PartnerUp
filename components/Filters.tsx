
import React from 'react';
import { CATEGORIES } from '../constants';

interface FiltersProps {
  filters: { category: string; search: string };
  setFilters: React.Dispatch<React.SetStateAction<{ category: string; search: string }>>;
}

const Filters: React.FC<FiltersProps> = ({ filters, setFilters }) => {
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters(prev => ({ ...prev, category: e.target.value }));
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({ ...prev, search: e.target.value }));
  };

  return (
    <div className="bg-card p-6 rounded-lg shadow-sm space-y-4">
      <h3 className="text-lg font-semibold text-text">Фильтры</h3>
      <div>
        <label htmlFor="search" className="block text-sm font-medium text-subtle">
          Поиск по названию
        </label>
        <input
          type="text"
          id="search"
          placeholder="Пробежка, волейбол..."
          value={filters.search}
          onChange={handleSearchChange}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
        />
      </div>
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-subtle">
          Категория
        </label>
        <select
          id="category"
          value={filters.category}
          onChange={handleCategoryChange}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
        >
          <option value="Все">Все</option>
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Filters;
