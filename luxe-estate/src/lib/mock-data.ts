import { Property } from '@/types/property';

const IMAGES = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1600607687644-aac4c15cecb1?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1502672260266-1c1c62f270b2?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
];

const getImages = (index: number) => {
  // Deterministic selection instead of Math.random() to prevent hydration mismatches
  const img1 = IMAGES[index % IMAGES.length];
  const img2 = IMAGES[(index + 1) % IMAGES.length];
  const img3 = IMAGES[(index + 2) % IMAGES.length];
  return [img1, img2, img3];
};

export const MOCK_PROPERTIES: Property[] = [
  // 6 Featured Properties
  { id: 'f1', title: 'The Beverly Hills Estate', price: 12500000, priceDisplay: '$12,500,000', address: '90210 Beverly Hills, CA', beds: 6, baths: 8, sqft: 8500, tags: ['EXCLUSIVE', 'NEW ARRIVAL'], images: getImages(0), type: 'Villa', category: 'featured' },
  { id: 'f2', title: 'Sunny Isles Penthouse', price: 4500000, priceDisplay: '$4,500,000', address: 'Miami Beach, FL', beds: 4, baths: 4, sqft: 4200, tags: ['FOR SALE', 'OCEAN VIEW'], images: getImages(1), type: 'Penthouse', category: 'featured' },
  { id: 'f3', title: 'Modern Aspen Retreat', price: 8900000, priceDisplay: '$8,900,000', address: 'Aspen, CO', beds: 5, baths: 6, sqft: 6100, tags: ['EXCLUSIVE'], images: getImages(2), type: 'House', category: 'featured' },
  { id: 'f4', title: 'Upper East Side Mansion', price: 22000000, priceDisplay: '$22,000,000', address: 'New York, NY', beds: 7, baths: 9, sqft: 10500, tags: ['NEW ARRIVAL'], images: getImages(3), type: 'House', category: 'featured' },
  { id: 'f5', title: 'Malibu Cliffside Villa', price: 15750000, priceDisplay: '$15,750,000', address: 'Malibu, CA', beds: 5, baths: 6, sqft: 7200, tags: ['EXCLUSIVE', 'FOR SALE'], images: getImages(4), type: 'Villa', category: 'featured' },
  { id: 'f6', title: 'Dubai Marina Penthouse', price: 6800000, priceDisplay: '$6,800,000', address: 'Dubai Marina, UAE', beds: 4, baths: 5, sqft: 5000, tags: ['FOR SALE'], images: getImages(5), type: 'Penthouse', category: 'featured' },
  
  // 19 Market Properties (Rentals and Sales)
  { id: 'm1', title: 'Downtown Loft', price: 3200, priceDisplay: '$3,200/mo', address: 'San Francisco, CA', beds: 1, baths: 1, sqft: 950, tags: ['FOR RENT'], images: getImages(6), type: 'Apartment', category: 'market' },
  { id: 'm2', title: 'Suburban Oasis', price: 1250000, priceDisplay: '$1,250,000', address: 'Austin, TX', beds: 4, baths: 3, sqft: 2800, tags: ['FOR SALE'], images: getImages(7), type: 'House', category: 'market' },
  { id: 'm3', title: 'Lakefront Condo', price: 4500, priceDisplay: '$4,500/mo', address: 'Chicago, IL', beds: 2, baths: 2, sqft: 1400, tags: ['FOR RENT'], images: getImages(8), type: 'Apartment', category: 'market' },
  { id: 'm4', title: 'Historic Townhouse', price: 2100000, priceDisplay: '$2,100,000', address: 'Boston, MA', beds: 3, baths: 3, sqft: 2200, tags: ['FOR SALE'], images: getImages(9), type: 'House', category: 'market' },
  { id: 'm5', title: 'High-Rise Luxury Appt', price: 5500, priceDisplay: '$5,500/mo', address: 'Seattle, WA', beds: 2, baths: 2, sqft: 1600, tags: ['FOR RENT', 'NEW ARRIVAL'], images: getImages(10), type: 'Apartment', category: 'market' },
  { id: 'm6', title: 'Desert Modern Home', price: 3400000, priceDisplay: '$3,400,000', address: 'Scottsdale, AZ', beds: 4, baths: 4, sqft: 4500, tags: ['FOR SALE'], images: getImages(11), type: 'Villa', category: 'market' },
  { id: 'm7', title: 'Beachside Bungalow', price: 6000, priceDisplay: '$6,000/mo', address: 'San Diego, CA', beds: 3, baths: 2, sqft: 1800, tags: ['FOR RENT'], images: getImages(12), type: 'House', category: 'market' },
  { id: 'm8', title: 'Mountain View Estate', price: 2800000, priceDisplay: '$2,800,000', address: 'Boulder, CO', beds: 5, baths: 4, sqft: 3800, tags: ['FOR SALE'], images: getImages(13), type: 'House', category: 'market' },
  { id: 'm9', title: 'Urban Art Deco Loft', price: 4800, priceDisplay: '$4,800/mo', address: 'Los Angeles, CA', beds: 2, baths: 2, sqft: 1500, tags: ['FOR RENT'], images: getImages(14), type: 'Apartment', category: 'market' },
  { id: 'm10', title: 'Riverside Retreat', price: 1850000, priceDisplay: '$1,850,000', address: 'Portland, OR', beds: 3, baths: 3, sqft: 2600, tags: ['FOR SALE'], images: getImages(15), type: 'House', category: 'market' },
  { id: 'm11', title: 'City Center Studio', price: 2500, priceDisplay: '$2,500/mo', address: 'New York, NY', beds: 1, baths: 1, sqft: 600, tags: ['FOR RENT'], images: getImages(16), type: 'Apartment', category: 'market' },
  { id: 'm12', title: 'Colonial Family Home', price: 950000, priceDisplay: '$950,000', address: 'Atlanta, GA', beds: 4, baths: 3, sqft: 3100, tags: ['FOR SALE'], images: getImages(17), type: 'House', category: 'market' },
  { id: 'm13', title: 'Luxury Skyscraper Condo', price: 7200, priceDisplay: '$7,200/mo', address: 'Miami, FL', beds: 3, baths: 3, sqft: 2100, tags: ['FOR RENT'], images: getImages(18), type: 'Apartment', category: 'market' },
  { id: 'm14', title: 'Golf Course Villa', price: 4200000, priceDisplay: '$4,200,000', address: 'Naples, FL', beds: 4, baths: 5, sqft: 4800, tags: ['FOR SALE'], images: getImages(19), type: 'Villa', category: 'market' },
  { id: 'm15', title: 'Rustic Cabin', price: 680000, priceDisplay: '$680,000', address: 'Gatlinburg, TN', beds: 2, baths: 2, sqft: 1400, tags: ['FOR SALE'], images: getImages(20), type: 'House', category: 'market' },
  { id: 'm16', title: 'Chic Parisian Flat', price: 5400, priceDisplay: '€4,500/mo', address: 'Paris, France', beds: 2, baths: 1, sqft: 1100, tags: ['FOR RENT'], images: getImages(21), type: 'Apartment', category: 'market' },
  { id: 'm17', title: 'Silicon Valley Smart Home', price: 3900000, priceDisplay: '$3,900,000', address: 'Palo Alto, CA', beds: 4, baths: 4, sqft: 3200, tags: ['FOR SALE'], images: getImages(22), type: 'House', category: 'market' },
  { id: 'm18', title: 'Tropical Island Villa', price: 8500000, priceDisplay: '$8,500,000', address: 'Maui, HI', beds: 5, baths: 5, sqft: 5400, tags: ['FOR SALE'], images: getImages(23), type: 'Villa', category: 'market' },
  { id: 'm19', title: 'Cozy Winter Chalet', price: 15000, priceDisplay: '$15,000/mo', address: 'Chamonix, France', beds: 4, baths: 4, sqft: 3000, tags: ['FOR RENT', 'EXCLUSIVE'], images: getImages(24), type: 'House', category: 'market' },
];
