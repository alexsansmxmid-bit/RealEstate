export interface Property {
  id: string;
  title: string;
  price: number;
  priceDisplay: string; // e.g., "$5,250,000" or "$3,200/mo"
  address: string;
  beds: number;
  baths: number;
  sqft: number;
  tags: string[]; // ["EXCLUSIVE", "FOR SALE"]
  images: string[]; // Array of URLs. Always use images[0] for the cover.
  type: 'House' | 'Apartment' | 'Villa' | 'Penthouse';
  category: 'featured' | 'market';
}
