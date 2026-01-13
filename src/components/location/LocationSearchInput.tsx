import { useEffect, useRef } from 'react';
import type { PartyLocation } from '../../types/location';

interface LocationSearchInputProps {
    onLocationSelect: (location: PartyLocation) => void;
    onLoadingChange: (loading: boolean) => void;
    onError: (error: string) => void;
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
}

export function LocationSearchInput({
    onLocationSelect,
    onLoadingChange,
    onError,
    value,
    onChange,
    disabled = false,
}: LocationSearchInputProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

    useEffect(() => {
        if (!inputRef.current || typeof google === 'undefined') {
            return;
        }

        try {
            // Initialize autocomplete
            const autocomplete = new google.maps.places.Autocomplete(inputRef.current, {
                fields: ['place_id', 'name', 'formatted_address', 'geometry'],
            });

            autocompleteRef.current = autocomplete;

            // Listen for place selection
            const listener = autocomplete.addListener('place_changed', () => {
                const place = autocomplete.getPlace();

                if (!place.geometry || !place.geometry.location) {
                    onError('No details available for the selected place');
                    return;
                }

                onLoadingChange(true);

                const location: PartyLocation = {
                    name: place.name || '',
                    address: place.formatted_address || '',
                    lat: place.geometry.location.lat(),
                    lng: place.geometry.location.lng(),
                    placeId: place.place_id,
                    source: 'search',
                };

                onLocationSelect(location);
                onChange(place.formatted_address || '');
                onLoadingChange(false);
            });

            return () => {
                if (listener) {
                    google.maps.event.removeListener(listener);
                }
            };
        } catch (error) {
            console.error('Error initializing autocomplete:', error);
            onError('Failed to initialize location search');
        }
    }, []);

    return (
        <div className="w-full">
            <label htmlFor="location-search" className="block text-sm font-medium text-gray-700 mb-1">
                Search Location
            </label>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                    <svg
                        className="h-5 w-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                    </svg>
                </div>
                <input
                    ref={inputRef}
                    id="location-search"
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Search for a location..."
                    disabled={disabled}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
            </div>
            <p className="mt-1 text-xs text-gray-500">
                Type to search or click on the map below
            </p>
        </div>
    );
}
