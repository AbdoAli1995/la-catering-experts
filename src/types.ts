export type EventType = 'corporate' | 'wedding' | 'party' | 'taco';

/** How the food reaches the event. Only set from explicit evidence in the record. */
export type ServiceStyle = 'drop-off' | 'full-service' | 'buffet' | 'boxed-lunch';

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
  /** Service styles with explicit evidence in this record. Absent when none is stated. */
  serviceStyles?: ServiceStyle[];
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
  /** Taco specialists carry their published starting figure in this form. */
  startingPrice?: string;
  minGuests?: number;
  specialty?: string;
  /** Menu sections named on the vendor's own site when it publishes no dish names. */
  menuSections?: string[];
  /** True for a taco cart or truck that is also one of the taco page's specialists. */
  tacoSpecialist?: boolean;
}

export interface TacoProvider {
  id: string;
  name: string;
  category: ('mobile' | 'truck' | 'event' | 'dropoff')[];
  /** Service styles with explicit evidence in this record. Absent when none is stated. */
  serviceStyles?: ServiceStyle[];
  /** True only when the provider's own site explicitly advertises wedding catering. */
  alsoWeddings?: boolean;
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
  /** Taco specialists carry their published starting figure in this form. */
  startingPrice?: string;
  minGuests?: number;
  specialty?: string;
  /** Menu sections named on the vendor's own site when it publishes no dish names. */
  menuSections?: string[];
}

export interface QuoteCalculation {
  eventType: string;
  ratePerGuest: number;
  guests: number;
  totalPrice: number;
  addonsTotal: number;
  grandTotal: number;
}
