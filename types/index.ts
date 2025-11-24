export type ActionCategory =
  | 'donation'
  | 'volunteer'
  | 'environmental'
  | 'community'
  | 'political'
  | 'educational'
  | 'health'
  | 'financial'
  | 'creative'
  | 'digital';

export type TimeCommitment = 'quick' | 'short' | 'medium' | 'ongoing';

export type ImpactLevel = 'individual' | 'local' | 'regional' | 'national' | 'global';

export interface ActivismAction {
  id: string;
  title: string;
  description: string;
  category: ActionCategory;
  subcategory?: string;
  timeCommitment: TimeCommitment;
  impact: ImpactLevel;

  // Location (optional - some actions are remote/digital)
  location?: {
    name?: string;
    address?: string;
    city: string;
    state: string;
    zipCode?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };

  // Contact & Action Info
  organization?: string;
  website?: string;
  phone?: string;
  email?: string;

  // Timing
  hoursAvailable?: string;
  isRecurring: boolean;
  nextAvailability?: Date;

  // Action Details
  whatToExpect?: string;
  whatToBring?: string;
  requirements?: string[];

  // Tags for filtering
  tags: string[];

  // For quick actions (can do right now)
  isQuickAction?: boolean;
  actionUrl?: string; // Direct link to take action
}

export interface UserLocation {
  lat: number;
  lng: number;
  city?: string;
  state?: string;
}
