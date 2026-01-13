import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import type { PartyLocation } from '../../types/location';

interface LocationPreviewProps {
    location: PartyLocation | null;
    onClear: () => void;
}

export function LocationPreview({ location, onClear }: LocationPreviewProps) {
    if (!location) {
        return null;
    }

    return (
        <Card className="p-4 bg-gradient-to-br from-primary-50 to-secondary-50">
            <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">📍</span>
                        <h4 className="font-semibold text-gray-900">Selected Location</h4>
                    </div>

                    {location.name && (
                        <div className="mb-2">
                            <span className="text-sm font-medium text-gray-700">Name:</span>
                            <p className="text-gray-900">{location.name}</p>
                        </div>
                    )}

                    <div className="mb-2">
                        <span className="text-sm font-medium text-gray-700">Address:</span>
                        <p className="text-gray-900">{location.address}</p>
                    </div>

                    <div className="flex gap-4 text-xs text-gray-600">
                        <div>
                            <span className="font-medium">Lat:</span> {location.lat.toFixed(6)}
                        </div>
                        <div>
                            <span className="font-medium">Lng:</span> {location.lng.toFixed(6)}
                        </div>
                    </div>

                    {location.placeId && (
                        <div className="mt-2 text-xs text-gray-500">
                            Place ID: {location.placeId}
                        </div>
                    )}
                </div>

                <Button
                    variant="secondary"
                    onClick={onClear}
                    className="text-sm px-3 py-1"
                >
                    Clear
                </Button>
            </div>
        </Card>
    );
}
