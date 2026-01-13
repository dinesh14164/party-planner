/// <reference types="@types/google.maps" />

let loadPromise: Promise<typeof google> | null = null;

/**
 * Load Google Maps JavaScript SDK using the script tag method
 * Returns a cached promise to avoid multiple loads
 */
export async function loadGoogleMaps(): Promise<typeof google> {
  if (loadPromise) {
    return loadPromise;
  }

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  if (!apiKey || apiKey === 'YOUR_GOOGLE_MAPS_API_KEY' || apiKey === '') {
    throw new Error(
      'Google Maps API key is not configured. Please add VITE_GOOGLE_MAPS_API_KEY to your .env file.'
    );
  }

  loadPromise = new Promise((resolve, reject) => {
    // Check if already loaded
    if (typeof google !== 'undefined' && typeof google.maps !== 'undefined') {
      resolve(google);
      return;
    }

    // Create callback function
    const callbackName = 'initGoogleMaps';
    (window as any)[callbackName] = () => {
      // Load additional libraries after main script loads
      Promise.all([
        google.maps.importLibrary('places'),
        google.maps.importLibrary('geocoding'),
      ])
        .then(() => {
          delete (window as any)[callbackName];
          resolve(google);
        })
        .catch(reject);
    };

    // Create and append script tag
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=${callbackName}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onerror = () => {
      delete (window as any)[callbackName];
      reject(new Error('Failed to load Google Maps script'));
    };

    document.head.appendChild(script);
  });

  return loadPromise;
}

/**
 * Check if Google Maps is already loaded
 */
export function isGoogleMapsLoaded(): boolean {
  return typeof google !== 'undefined' && typeof google.maps !== 'undefined';
}

/**
 * Get the default map center (Delhi, India)
 */
export function getDefaultMapCenter(): google.maps.LatLngLiteral {
  return {
    lat: 28.6139, // Delhi, India
    lng: 77.2090,
  };
}

/**
 * Get user's current location using browser geolocation API
 * Falls back to Delhi, India if geolocation fails or is denied
 */
export async function getUserLocation(): Promise<google.maps.LatLngLiteral> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(getDefaultMapCenter());
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => {
        // If user denies permission or error occurs, use default location
        resolve(getDefaultMapCenter());
      },
      {
        timeout: 5000,
        maximumAge: 300000, // Cache for 5 minutes
      }
    );
  });
}

/**
 * Validate latitude value
 */
export function isValidLatitude(lat: number): boolean {
  return lat >= -90 && lat <= 90;
}

/**
 * Validate longitude value
 */
export function isValidLongitude(lng: number): boolean {
  return lng >= -180 && lng <= 180;
}

/**
 * Validate coordinates
 */
export function isValidCoordinates(lat: number, lng: number): boolean {
  return isValidLatitude(lat) && isValidLongitude(lng);
}
