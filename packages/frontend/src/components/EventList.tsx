'use client';

import { useState, useEffect } from 'react';
import { eventApi } from '@/services/api';
import { EventCard } from './EventCard';
import { SearchFilters } from './SearchFilters';
import type { Event, EventSearchParams } from '@kids-events/shared';

export function EventList() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useState<EventSearchParams>({
    page: 1,
    limit: 20,
  });

  useEffect(() => {
    loadEvents();
  }, [searchParams]);

  async function loadEvents() {
    try {
      setLoading(true);
      const response = await eventApi.search(searchParams);
      setEvents(response.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load events');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        <p className="mt-4 text-gray-600">Loading events...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div>
      <SearchFilters params={searchParams} onParamsChange={setSearchParams} />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {events.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">No events found. Try adjusting your filters.</p>
        </div>
      )}
    </div>
  );
}
