import { EventList } from '@/components/EventList';

export default function EventsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Browse Events</h1>
      <EventList />
    </div>
  );
}
