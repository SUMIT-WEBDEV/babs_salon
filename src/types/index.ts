export interface BookingFormValues {
  name: string;
  phone: string;
  service: string;
  date: string; // ISO yyyy-mm-dd from <input type="date">
  notes?: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  blurb: string;
  treatments: string[];
  priceFrom?: string;
  /** Optional photo for the service card. Falls back to a placeholder if unset. */
  image?: string;
  imageAlt?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  rating: number; // 1-5
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface ValueProp {
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}
