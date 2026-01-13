import { useEffect, useState } from 'react';
import { loadGoogleMaps } from '../../lib/googleMaps';
import { useLocationState } from '../../hooks/useLocationState';
import { LocationSearchInput } from './LocationSearchInput';
import { MapPicker } from './MapPicker';
import { LocationPreview } from './LocationPreview';
import type { PartyLocation } from '../../types/location';

interface LocationPickerProps {
    onLocationChange: (location: PartyLocation | null) => void;
    initialLocation?: PartyLocation | null;
    disabled?: boolean;
}

export function LocationPicker({
    onLocationChange,
    initialLocation,
    disabled = false,
}: LocationPickerProps) {
    const [isGoogleMapsLoaded, setIsGoogleMapsLoaded] = useState(false);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [searchValue, setSearchValue] = useState(initialLocation?.address || '');

    const {
        location,
        isLoading,
        error,
        updateLocation,
        setLoadingState,
        setErrorState,
        clearLocation,
    } = useLocationState(initialLocation);

    // Load Google Maps SDK
    useEffect(() => {
        let mounted = true;

        const loadMaps = async () => {
            try {
                await loadGoogleMaps();
                if (mounted) {
                    setIsGoogleMapsLoaded(true);
                }
            } catch (error) {
                console.error('Failed to load Google Maps:', error);
                if (mounted) {
                    setLoadError(
                        error instanceof Error
                            ? error.message
                            : 'Failed to load Google Maps. Please check your API key configuration.'
                    );
                }
            }
        };

        loadMaps();

        return () => {
            mounted = false;
        };
    }, []);

    // Notify parent when location changes
    useEffect(() => {
        onLocationChange(location);
    }, [location, onLocationChange]);

    const handleLocationSelect = (newLocation: PartyLocation) => {
        updateLocation(newLocation);
        if (newLocation.source === 'map') {
            setSearchValue(newLocation.address);
        }
    };

    const handleClearLocation = () => {
        clearLocation();
        setSearchValue('');
    };

    // Show loading state while Google Maps is loading
    if (!isGoogleMapsLoaded && !loadError) {
        return (
            <div className="space-y-4">
                <div className="p-8 text-center glass rounded-lg">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mb-4"></div>
                    <p className="text-gray-600">Loading Google Maps...</p>
                </div>
            </div>
        );
    }

    // Show error if Google Maps failed to load
    if (loadError) {
        return (
            <div className="space-y-4">
                <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-start gap-3">
                        <span className="text-2xl">⚠️</span>
                        <div>
                            <h4 className="font-semibold text-red-900 mb-1">Failed to Load Google Maps</h4>
                            <p className="text-sm text-red-700">{loadError}</p>
                            <p className="text-xs text-red-600 mt-2">
                                Please add your <code>VITE_GOOGLE_MAPS_API_KEY</code> to the .env file.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Fallback to text input */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Location (Text)
                    </label>
                    <input
                        type="text"
                        value={searchValue}
                        onChange={(e) => {
                            setSearchValue(e.target.value);
                            if (e.target.value) {
                                updateLocation({
                                    name: '',
                                    address: e.target.value,
                                    lat: 0,
                                    lng: 0,
                                    source: 'search',
                                });
                            } else {
                                clearLocation();
                            }
                        }}
                        placeholder="Enter location as text..."
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        disabled={disabled}
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {/* Search Input */}
            <LocationSearchInput
                value={searchValue}
                onChange={setSearchValue}
                onLocationSelect={handleLocationSelect}
                onLoadingChange={setLoadingState}
                onError={setErrorState}
                disabled={disabled || isLoading}
            />

            {/* Map Picker */}
            <MapPicker
                location={location}
                onLocationSelect={handleLocationSelect}
                onLoadingChange={setLoadingState}
                onError={setErrorState}
            />

            {/* Location Preview */}
            {location && (
                <LocationPreview location={location} onClear={handleClearLocation} />
            )}

            {/* Error Display */}
            {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-800">{error}</p>
                </div>
            )}

            {/* Loading Indicator */}
            {isLoading && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                    <span>Processing location...</span>
                </div>
            )}
        </div>
    );
}
