// Location types for Google Maps integration
export type PartyLocation = {
  name: string;
  address: string;
  lat: number;
  lng: number;
  placeId?: string;
  source: 'search' | 'map';
};

export type CreatePartyLocation = {
  name: string;
  address: string;
  lat: number;
  lng: number;
  placeId?: string;
};
