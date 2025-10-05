import React, { useState } from 'react';
import { Event, User } from '../types';
import { MapPinIcon } from './icons/MapPinIcon';
import { UsersIcon } from './icons/UsersIcon';
import { useGeolocation } from '../hooks/useGeolocation';
import { UserLocationIcon } from './icons/UserLocationIcon';
import { AlertIcon } from './icons/AlertIcon';

const GeolocationNotification: React.FC<{ message: string }> = ({ message }) => (
    <div className="absolute top-0 left-0 right-0 bg-yellow-100 border-b-2 border-yellow-300 text-yellow-800 p-3 text-sm flex items-center justify-center z-20 shadow-md">
        <AlertIcon className="w-5 h-5 mr-2" />
        {message}
    </div>
);

// Define bounding boxes for different cities to simulate map projection
const BOUNDING_BOXES: { [key: string]: { minLat: number; maxLat: number; minLng: number; maxLng: number } } = {
    'Москва': { minLat: 55.6, maxLat: 55.9, minLng: 37.4, maxLng: 37.85 },
    'Ташкент': { minLat: 41.22, maxLat: 41.38, minLng: 69.15, maxLng: 69.35 },
    'Санкт-Петербург': { minLat: 59.85, maxLat: 60.0, minLng: 30.2, maxLng: 30.45 },
};


interface MapViewProps {
    events: Event[];
    currentUser: User;
    className?: string;
}

const MapView: React.FC<MapViewProps> = ({ events, currentUser, className = 'h-96' }) => {
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    const { error, data: coordinates } = useGeolocation();

    const projectCoordinates = (lat: number, lng: number, city: string) => {
        const box = BOUNDING_BOXES[city] || BOUNDING_BOXES['Москва']; // Default to Moscow
        if (lat < box.minLat || lat > box.maxLat || lng < box.minLng || lng > box.maxLng) {
            return null; // Don't render if outside the visible map area
        }
        const y = 100 - ((lat - box.minLat) / (box.maxLat - box.minLat)) * 100;
        const x = ((lng - box.minLng) / (box.maxLng - box.minLng)) * 100;
        return { top: `${y}%`, left: `${x}%` };
    };

    const handleMarkerClick = (event: Event, e: React.MouseEvent) => {
        e.stopPropagation();
        setSelectedEvent(event);
    };

    const handleMapClick = () => {
        setSelectedEvent(null);
    }

    const userPosition = coordinates ? projectCoordinates(coordinates.lat, coordinates.lng, currentUser.city) : null;
    
    return (
        <div 
            className={`relative w-full bg-gray-200 rounded-lg overflow-hidden shadow-lg ${className}`}
            style={{
                backgroundImage: `url('https://static-maps.yandex.ru/1.x/?ll=37.620393,55.753960&z=12&l=map&size=650,450')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
            onClick={handleMapClick}
        >
            {error && <GeolocationNotification message={`Чтобы видеть события рядом с вами, разрешите доступ к геолокации. Показываем события в городе: ${currentUser.city}.`} />}

            {userPosition && (
                <div style={{ position: 'absolute', ...userPosition, transform: 'translate(-50%, -50%)', zIndex: 1 }}>
                    <UserLocationIcon className="w-8 h-8 text-blue-500" />
                </div>
            )}

            {events.map(event => {
                const position = projectCoordinates(event.latitude, event.longitude, currentUser.city);
                if (!position) return null;

                return (
                    <div key={event.id} style={{ position: 'absolute', ...position, transform: 'translate(-50%, -100%)' }}>
                        <button 
                            onClick={(e) => handleMarkerClick(event, e)}
                            className="transition-transform duration-200 hover:scale-125"
                            aria-label={`Показать событие: ${event.title}`}
                        >
                            <MapPinIcon className="w-10 h-10 text-primary drop-shadow-lg" />
                        </button>
                        {selectedEvent && selectedEvent.id === event.id && (
                            <div className="absolute bottom-full mb-2 w-64 bg-white rounded-lg shadow-xl p-3 z-10" onClick={e => e.stopPropagation()}>
                                <h4 className="font-bold text-text truncate">{event.title}</h4>
                                <p className="text-sm text-subtle">{new Date(event.dateTime).toLocaleDateString('ru-RU', { month: 'long', day: 'numeric' })}</p>
                                <div className="flex items-center text-sm text-subtle mt-1">
                                    <UsersIcon className="w-4 h-4 mr-1"/>
                                    <span>{event.participants.length} / {event.participantsNeeded}</span>
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default MapView;