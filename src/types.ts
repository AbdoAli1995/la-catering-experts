export type EventType = 'corporate' | 'wedding' | 'party' | 'taco';

export interface SignatureDish {
  name: string;
  /** How the vendor presents the dish, e.g. 'Tray-passed' or 'Hot buffet entree'. */
  note?: string;
}

/**
 * A price the vendor publishes itself. The field is absent when the vendor
 * publishes no figure at all; it is never filled with an estimate.
 */
export interface PublishedPrice {
  amount: number;
  /** What the figure is for: 'per person', 'per taco', ... */
  unit: string;
  /** How the vendor frames it: 'from', 'starting at', ... */
  qualifier?: string;
  /** Context that belongs next to the figure, e.g. the guest tier it applies to. */
  note?: string;
}

export interface CateringCompany {
  id: string;
  name: string;
  categories: string[]; // e.g. ['corporate', 'weddings', 'breakfast', 'tacos', 'film', 'vegan']
  area: string;
  tags: string[];
  url?: string;
  phone?: string;
  priceLevel?: '$' | '$$' | '$$$' | '$$$$';
  description?: string;
  isClaimable?: boolean;
  /** Dishes confirmed on the vendor's own menu or site. Absent when nothing was verified. */
  dishes?: SignatureDish[];
  /** The vendor's own published price, when they publish one. */
  price?: PublishedPrice;
  /** True for a taco cart or truck that is also one of the taco page's specialists. */
  tacoSpecialist?: boolean;
}

export interface TacoProvider {
  id: string;
  name: string;
  category: ('mobile' | 'truck' | 'event' | 'dropoff')[];
  area: string;
  description: string;
  url: string;
  specialty?: string;
  minGuests?: number;
  startingPrice?: string;
  tags?: string[];
  /** Dishes confirmed on the vendor's own menu or site. Absent when nothing was verified. */
  dishes?: SignatureDish[];
  /** The vendor's own published price, when they publish one. */
  price?: PublishedPrice;
}

export interface QuoteCalculation {
  eventType: string;
  ratePerGuest: number;
  guests: number;
  totalPrice: number;
  addonsTotal: number;
  grandTotal: number;
}
