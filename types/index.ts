export interface Protest {
  id: string;
  title: string;
  description: string;
  date: Date;
  location: {
    address: string;
    city: string;
    state: string;
    zipCode: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  organizer: string;
  cause: string[];
  estimatedAttendance?: number;
  isOngoing: boolean;
}

export interface ActivismSuggestion {
  id: string;
  title: string;
  description: string;
  category: 'digital' | 'community' | 'educational' | 'financial' | 'creative' | 'political';
  timeCommitment: 'low' | 'medium' | 'high';
  impact: 'individual' | 'local' | 'national' | 'global';
  examples: string[];
  resources?: string[];
}

export interface UserLocation {
  lat: number;
  lng: number;
  city?: string;
  state?: string;
}
