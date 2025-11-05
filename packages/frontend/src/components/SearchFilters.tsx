'use client';

import { useState } from 'react';
import type { EventSearchParams, EventCategory } from '@kids-events/shared';

interface SearchFiltersProps {
  params: EventSearchParams;
  onParamsChange: (params: EventSearchParams) => void;
}

export function SearchFilters({ params, onParamsChange }: SearchFiltersProps) {
  const [location, setLocation] = useState(params.location || '');
  const [category, setCategory] = useState(params.categories?.[0] || '');
  const [priceType, setPriceType] = useState(params.priceType || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onParamsChange({
      ...params,
      location: location || undefined,
      categories: category ? [category as EventCategory] : undefined,
      priceType: priceType as any,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <div className="grid md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Helsinki"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">All Categories</option>
            <option value="sports">Sports</option>
            <option value="arts">Arts</option>
            <option value="education">Education</option>
            <option value="entertainment">Entertainment</option>
            <option value="outdoor">Outdoor</option>
            <option value="workshop">Workshop</option>
            <option value="festival">Festival</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price
          </label>
          <select
            value={priceType}
            onChange={(e) => setPriceType(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">All Prices</option>
            <option value="free">Free</option>
            <option value="paid">Paid</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700 transition-colors"
          >
            Search
          </button>
        </div>
      </div>
    </form>
  );
}
