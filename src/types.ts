/** One step in a parcel's journey. */
export interface TrackingEvent {
  time: string;
  description: string;
}

/** A parcel's tracking result, normalised across couriers. */
export interface Tracking {
  courier: string;
  trackingNumber: string;
  status: string;
  shippedAt: string;
  sender: string;
  destination: string;
  lastUpdate: string;
  history: TrackingEvent[];
}
