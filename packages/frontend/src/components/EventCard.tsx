'use client';

import Link from 'next/link';
import type { Event } from '@kids-events/shared';

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {event.imageUrl && (
        <img
          src={event.imageUrl}
          alt={event.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium">
            {event.category}
          </span>
          {event.price.type === 'free' ? (
            <span className="text-green-600 font-semibold">Free</span>
          ) : (
            <span className="text-gray-600">
              {event.price.amount} {event.price.currency}
            </span>
          )}
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>

        <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>

        <div className="space-y-2 text-sm text-gray-500">
          <div className="flex items-center">
            <span className="mr-2">📅</span>
            <span>{formatDate(event.startDate)}</span>
          </div>
          <div className="flex items-center">
            <span className="mr-2">📍</span>
            <span>{event.location.city}</span>
          </div>
          <div className="flex items-center">
            <span className="mr-2">👶</span>
            <span>Ages {event.ageRange.min}-{event.ageRange.max}</span>
          </div>
        </div>

        <Link
          href={`/events/${event.id}`}
          className="mt-4 block w-full text-center bg-primary-600 text-white py-2 rounded-md hover:bg-primary-700 transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
