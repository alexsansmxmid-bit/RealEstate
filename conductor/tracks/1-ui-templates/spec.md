# Specification: Home Discover Screen (LuxeEstate)

## Overview
A modern, high-end real estate discovery platform interface ("LuxeEstate") designed for browsing premium properties. The design is clean, utilizing ample white space and a sophisticated typography palette.

## UI Components & Sections

### 1. Header (Navigation Bar)
- **Logo:** "LuxeEstate" text/icon at the top left.
- **Main Navigation:** Links for "Buy", "Rent", "Sell", and "Saved Homes".
- **Utility Icons:** Search icon, notification bell icon (with a possible badge), and a user profile avatar.

### 2. Hero & Search Section
- **Title:** Centered large heading "Find your sanctuary."
- **Search Bar:** A prominent search input field with:
  - Search icon on the left.
  - Placeholder: "Search by city, neighborhood, or address...".
  - "Search" button with a dark green/teal background on the right.
- **Category Filters:** A horizontal list of pill-shaped buttons:
  - Categories: "All", "House", "Apartment", "Villa", "Penthouse".
  - "Filters" button with an icon.

### 3. Featured Collections
- **Header:** Title "Featured Collections" and subtitle "Curated properties for the discerning eye.".
- **Action:** "View all" link with an arrow.
- **Featured Cards (Large):**
  - Grid: 2 columns.
  - Badges: Top-left ("EXCLUSIVE", "NEW ARRIVAL").
  - Save Icon: Heart button at the top-right.
  - Media: Large property image (first image from a collection of multiple).
  - Info Overlay/Bottom Section:
    - Property Name (e.g., "The Glass Pavilion").
    - Location/Address (e.g., "Beverly Hills, California").
    - Price (e.g., "$5,250,000").
    - Stats: Beds, Baths, and Area (sq ft).

### 4. New in Market
- **Header:** Title "New in Market" and subtitle "Fresh opportunities added this week.".
- **Tab Switcher:** Filter options ("All", "Buy", "Rent").
- **Property Cards (Standard):**
  - Grid: 4 columns.
  - Badges: Bottom-left ("FOR SALE", "FOR RENT").
  - Save Icon: Heart button at the top-right.
  - Media: Property image (first image from a collection of multiple).
  - Info:
    - Price (e.g., "$850,000").
    - Property Name (e.g., "Modern Family Home").
    - Location/Address (e.g., "123 Pine St, Seattle").
    - Stats: Beds, Baths, and Area (sq ft).

### 5. Pagination
- **Action:** A centered "Load more properties" button at the bottom.

## Data Structure Requirements
- **Property Entity:**
  - `id`: Unique identifier.
  - `name`: Property title.
  - `address`: Full address.
  - `price`: Numeric value (formatted for display).
  - `type`: Category (House, Apartment, etc.).
  - `status`: Transaction type (For Sale, For Rent, Exclusive, New Arrival).
  - `beds`: Number of bedrooms.
  - `baths`: Number of bathrooms.
  - `area`: Total area in sq ft/m2.
  - `images`: Array of image URLs (at least 3-5 per property). **First image is the cover.**
  - `isFeatured`: Boolean to distinguish Featured vs New Market.

## Required Shadcn Components
- **NavigationMenu:** For the main header.
- **Input:** For the hero search bar.
- **Button:** For search, filters, and "Load more".
- **Badge:** For property status labels.
- **Card:** For property item containers.
- **Tabs:** For the "New in Market" category switcher.
- **Avatar:** For the user profile icon.
- **Separator:** For section dividers.
- **ScrollArea:** For the category pill list if responsive.
- **Tooltip:** For utility icons in the header.
