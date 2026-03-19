# Track 1: UI Templates Implementation (LuxeEstate)

## Goal
Implement the Home Discover Screen for LuxeEstate using Next.js, Tailwind CSS 4, and shadcn/ui based on the design specification.

## Implementation Plan

### Phase 1: Environment Setup & shadcn/ui Initialization
- [ ] Initialize shadcn/ui in the `utmcalc` project.
- [ ] Identify and install all necessary shadcn components:
  - `navigation-menu`
  - `input`
  - `button`
  - `badge`
  - `card`
  - `tabs`
  - `avatar`
  - `separator`
  - `scroll-area`
  - `tooltip`

### Phase 2: Data Modeling & Mock Data
- [ ] Define the `Property` interface/type with support for multiple images.
- [ ] Create a `mock-data.ts` file.
- [ ] Generate at least 25 mock properties following the specified structure:
  - Each property must have an array of 3-5 images.
  - Mix of "Featured" (large cards) and "New in Market" (standard cards).
  - Varied statuses: Exclusive, New Arrival, For Sale, For Rent.

### Phase 3: Component Development
- [ ] Create a reusable `PropertyCard` component:
  - Support for "large" (featured) and "standard" (grid) variants.
  - Logic to display the first image in the `images` array as the cover.
- [ ] Develop the `Header` component with navigation and user profile.
- [ ] Develop the `Hero` section with the search bar and category filters.
- [ ] Develop the `PropertySection` wrapper for "Featured Collections" and "New in Market".

### Phase 4: Page Assembly & Layout
- [ ] Implement the main layout in `app/page.tsx`.
- [ ] Integrate all sections: Header, Hero, Featured Collections (2-column grid), New in Market (4-column grid).
- [ ] Add the "Load more properties" functionality (mocked).

### Phase 5: Refinement & Validation
- [ ] Ensure responsive design for all screen sizes.
- [ ] Verify that all 25 mock properties are rendered correctly across sections.
- [ ] Polish styles (colors, typography, spacing) to match the `screen.png` aesthetic.
