import React, { useState, useMemo } from 'react';
import { Event, User } from '../types';
import MapView from './MapView';
import { useGeolocation } from '../hooks/useGeolocation';
import { getDistance } from '../geolocation';

interface ExploreViewProps {
    events: Event[];
    currentUser: User;
}

const ExploreView: React.FC<ExploreViewProps> = ({ events, currentUser }) => {
  const { data: userCoords } = useGeolocation();
  const [distance, setDistance] = useState<'all' | 1 | 5 | 10>('all');
  const distanceOptions: Array<'all' | 1 | 5 | 10> = ['all', 1, 5, 10];

  const filteredEvents = useMemo(() => {
    if (distance === 'all' || !userCoords) {
        return events;
    }
    return events.filter(event => {
        const eventDistance = getDistance(userCoords.lat, userCoords.lng, event.latitude, event.longitude);
        return eventDistance <= distance;
    });
  }, [events, distance, userCoords]);

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold text-text">Карта событий</h1>
      <p className="text-subtle">Нажмите на метку, чтобы узнать подробности о событии.</p>
      
      <div className="flex items-center gap-2 bg-card p-2 rounded-lg shadow-sm">
        <span className="font-semibold text-subtle mr-2 pl-2">Показать в радиусе:</span>
        {distanceOptions.map(option => {
            const isActive = distance === option;
            return (
                <button
                    key={option}
                    onClick={() => setDistance(option)}
                    className={`px-4 py-2 rounded-md font-semibold text-sm transition-colors ${
                        isActive ? 'bg-primary text-white shadow' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                    {option === 'all' ? 'Все' : `${option} км`}
                </button>
            )
        })}
      </div>

      <div className="h-[calc(100vh-21rem)]">
          <MapView events={filteredEvents} currentUser={currentUser} className="h-full" />
      </div>
    </div>
  );
};

export default ExploreView;