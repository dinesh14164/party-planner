import { useEffect, useRef, useState } from 'react';
import { getUserLocation, isValidCoordinates } from '../../lib/googleMaps';
import type { PartyLocation } from '../../types/location';

interface MapPickerProps {
    location: PartyLocation | null;
    onLocationSelect: (location: PartyLocation) => void;
    onLoadingChange: (loading: boolean) => void;
    onError: (error: string) => void;
}

export function MapPicker({
    location,
    onLocationSelect,
    onLoadingChange,
    onError,
}: MapPickerProps) {
    const mapRef = useRef<HTMLDivElement | null>(null);
    const googleMapRef = useRef<google.maps.Map | null>(null);
    const markerRef = useRef<google.maps.Marker | null>(null);
    const geocoderRef = useRef<google.maps.Geocoder | null>(null);
    const [isMapReady, setIsMapReady] = useState(false);
    const [userLocation, setUserLocation] = useState<google.maps.LatLngLiteral | null>(null);

    // Get user location on mount
    useEffect(() => {
        getUserLocation().then(setUserLocation).catch(() => {
            // Silently fail and use default
        });
    }, []);

    // Initialize map
    useEffect(() => {
        if (!mapRef.current || typeof google === 'undefined' || isMapReady || !userLocation) {
            return;
        }

        try {
            const mapCenter = location
                ? { lat: location.lat, lng: location.lng }
                : userLocation;

            const map = new google.maps.Map(mapRef.current, {
                center: mapCenter,
                zoom: location ? 15 : 12,
                mapTypeControl: false,
                streetViewControl: false,
                fullscreenControl: false,
            });

            googleMapRef.current = map;
            geocoderRef.current = new google.maps.Geocoder();

            // Create marker
            const marker = new google.maps.Marker({
                map,
                position: location ? { lat: location.lat, lng: location.lng } : undefined,
                draggable: true,
                visible: !!location,
            });

            markerRef.current = marker;

            // Handle map click
            map.addListener('click', (e: google.maps.MapMouseEvent) => {
                if (e.latLng) {
                    handleLocationSelect(e.latLng.lat(), e.latLng.lng());
                }
            });

            // Handle marker drag
            marker.addListener('dragend', () => {
                const position = marker.getPosition();
                if (position) {
                    handleLocationSelect(position.lat(), position.lng());
                }
            });

            setIsMapReady(true);
        } catch (error) {
            console.error('Error initializing map:', error);
            onError('Failed to initialize map');
        }
    }, [isMapReady, userLocation, location, onError]);

    // Update marker when location changes from search
    useEffect(() => {
        if (!isMapReady || !googleMapRef.current || !markerRef.current) {
            return;
        }

        if (location) {
            const position = { lat: location.lat, lng: location.lng };

            markerRef.current.setPosition(position);
            markerRef.current.setVisible(true);
            googleMapRef.current.panTo(position);
            googleMapRef.current.setZoom(15);
        } else {
            markerRef.current.setVisible(false);
        }
    }, [location, isMapReady]);

    const handleLocationSelect = async (lat: number, lng: number) => {
        if (!geocoderRef.current || !markerRef.current || !googleMapRef.current) {
            return;
        }

        if (!isValidCoordinates(lat, lng)) {
            onError('Invalid coordinates selected');
            return;
        }

        onLoadingChange(true);

        try {
            const results = await geocoderRef.current.geocode({
                location: { lat, lng },
            });

            if (results.results && results.results.length > 0) {
                const place = results.results[0];
                const location: PartyLocation = {
                    name: '',
                    address: place.formatted_address,
                    lat,
                    lng,
                    placeId: place.place_id,
                    source: 'map',
                };

                // Update marker and map
                markerRef.current.setPosition({ lat, lng });
                markerRef.current.setVisible(true);
                googleMapRef.current.panTo({ lat, lng });

                onLocationSelect(location);
            } else {
                onError('Could not find address for this location');
            }
        } catch (error) {
            console.error('Geocoding error:', error);
            onError('Failed to get address for selected location');
        } finally {
            onLoadingChange(false);
        }
    };

    return (
        <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 mb-2">
                Or select on map
            </label>
            <div
                ref={mapRef}
                className="w-full h-96 rounded-lg border border-gray-300 bg-gray-100"
                style={{ minHeight: '384px' }}
            />
            <p className="text-xs text-gray-500 mt-1">
                Click anywhere on the map or drag the marker to select a location
            </p>
        </div>
    );
}
