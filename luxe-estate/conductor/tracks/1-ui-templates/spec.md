# Specification: Home Discover Screen (LuxeEstate)

## Overview
A premium real estate discovery interface ("LuxeEstate") designed for high-end property browsing. The UI emphasizes high-quality visuals, clean typography, and intuitive filtering.

## UI Components & Sections

### 1. Global Header
- **Logo**: "LuxeEstate" (Left).
- **Navigation**: "Buy", "Rent", "Sell", "Saved Homes". 
  - *Note*: "Buy" should have an active state (underline/color change).
- **Actions**: Search icon, Notification bell (with badge support), and User Profile Avatar (Right).

### 2. Hero & Discovery Section
- **Heading**: Centered "Find your sanctuary." with a teal decorative underline on the last word.
- **Search Bar**: 
  - Rounded container with a magnifying glass icon.
  - Placeholder: "Search by city, neighborhood, or address...".
  - Button: "Search" with teal background.
- **Category Filter Bar**:
  - Horizontal list of pill buttons: "All", "House", "Apartment", "Villa", "Penthouse".
  - "Filters" button with a settings/slider icon.

### 3. Featured Collections
- **Layout**: 2-column grid of large cards.
- **Content**: Title "Featured Collections", Subtitle "Curated properties for the discerning eye", and a "View all" link with an arrow.
- **Card Elements**:
  - Large cover image (Primary image from array).
  - Badges: Top-left labels (e.g., "EXCLUSIVE", "NEW ARRIVAL").
  - Save: Heart icon button (top-right).
  - Info: Property Name, Price (formatted), Address (with pin icon), and Stats (Beds, Baths, sq ft with icons).

### 4. New in Market
- **Layout**: 4-column grid of standard cards.
- **Header Actions**: Toggle tabs for "All", "Buy", "Rent".
- **Card Elements**: Similar to featured but more compact. Price may include "/mo" for rentals. Labels: "FOR SALE" (teal) or "FOR RENT" (blue).

### 5. Pagination
- **Action**: Centered "Load more properties" button with a subtle border/shadow.

## Technical Requirements

### Data Model (Property)
```typescript
interface Property {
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
```

### Required Shadcn/UI Components
- `NavigationMenu`: Header links.
- `Input`: Search bar.
- `Button`: Search, Filters, View All, Pagination.
- `Badge`: Status tags on cards.
- `Card`: Property containers.
- `Tabs`: "New in Market" toggle.
- `Avatar`: User profile.
- `Separator`: Subtle dividers between sections.
- `Tooltip`: Hover info for stats/icons.
