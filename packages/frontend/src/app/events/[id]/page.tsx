'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { eventApi } from '@/services/api';
import type { Event } from '@kids-events/shared';

export default function EventDetailPage() {
  const params = useParams();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadEvent();
  }, [params.id]);

  async function loadEvent() {
    try {
      setLoading(true);
      const response = await eventApi.getById(params.id as string);
      setEvent(response.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load event');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-gray-600">Loading event...</p>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <p className="text-red-600">{error || 'Event not found'}</p>
        </div>
      </div>
    );
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Handle both nested and flat structures from API
  const priceType = (event as any).priceType || event.price?.type;
  const priceAmount = (event as any).priceAmount || event.price?.amount;
  const priceCurrency = (event as any).priceCurrency || event.price?.currency;
  const locationName = (event as any).locationName || event.location?.name;
  const locationAddress = (event as any).locationAddress || event.location?.address;
  const locationCity = (event as any).locationCity || event.location?.city;
  const ageMin = (event as any).ageMin ?? event.ageRange?.min;
  const ageMax = (event as any).ageMax ?? event.ageRange?.max;
  const organizerName = (event as any).organizerName || event.organizer?.name;
  const organizerEmail = (event as any).organizerEmail || event.organizer?.email;
  const organizerPhone = (event as any).organizerPhone || event.organizer?.phone;
  const organizerWebsite = (event as any).organizerWebsite || event.organizer?.website;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {event.imageUrl && (
          <img
            src={event.imageUrl}
            alt={event.title}
            className="w-full h-96 object-cover"
          />
        )}

        <div className="p-8">
          <div className="flex items-center justify-between mb-4">
            <span className="px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-medium">
              {event.category}
            </span>
            {priceType === 'free' ? (
              <span className="text-2xl text-green-600 font-semibold">Free</span>
            ) : (
              <span className="text-2xl text-gray-900 font-semibold">
                {priceAmount} {priceCurrency}
              </span>
            )}
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">{event.title}</h1>

          <div className="prose max-w-none mb-8">
            <p className="text-gray-600 text-lg">{event.description}</p>
          </div>

          <div className="border-t border-gray-200 pt-6 space-y-4">
            <div className="flex items-start">
              <span className="text-2xl mr-4">📅</span>
              <div>
                <p className="font-semibold text-gray-900">Date & Time</p>
                <p className="text-gray-600">{formatDate(event.startDate)}</p>
                <p className="text-gray-500 text-sm">
                  Until {formatDate(event.endDate)}
                </p>
              </div>
            </div>

            {(locationName || locationAddress || locationCity) && (
              <div className="flex items-start">
                <span className="text-2xl mr-4">📍</span>
                <div>
                  <p className="font-semibold text-gray-900">Location</p>
                  {locationName && <p className="text-gray-600">{locationName}</p>}
                  {locationAddress && <p className="text-gray-500 text-sm">{locationAddress}</p>}
                  {locationCity && <p className="text-gray-500 text-sm">{locationCity}</p>}
                </div>
              </div>
            )}

            {ageMin !== undefined && ageMax !== undefined && (
              <div className="flex items-start">
                <span className="text-2xl mr-4">👶</span>
                <div>
                  <p className="font-semibold text-gray-900">Age Range</p>
                  <p className="text-gray-600">
                    Suitable for ages {ageMin} to {ageMax}
                  </p>
                </div>
              </div>
            )}

            {organizerName && (
              <div className="flex items-start">
                <span className="text-2xl mr-4">👥</span>
                <div>
                  <p className="font-semibold text-gray-900">Organizer</p>
                  <p className="text-gray-600">{organizerName}</p>
                  {organizerEmail && (
                    <p className="text-gray-500 text-sm">{organizerEmail}</p>
                  )}
                  {organizerPhone && (
                    <p className="text-gray-500 text-sm">{organizerPhone}</p>
                  )}
                  {organizerWebsite && (
                    <a
                      href={organizerWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:underline text-sm"
                    >
                      Visit website
                    </a>
                  )}
                </div>
              </div>
            )}

            {event.tags && event.tags.length > 0 && (
              <div className="flex items-start">
                <span className="text-2xl mr-4">🏷️</span>
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {event.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 flex gap-4">
            <button className="flex-1 bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
              Save Event
            </button>
            <a
              href={event.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-white border-2 border-primary-600 text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors text-center"
            >
              Visit Source
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
