# Track 1: UI Templates Implementation (LuxeEstate)

## Goal
Build the LuxeEstate Home Discover screen using Next.js, Tailwind CSS 4, and Shadcn/UI, focusing on a robust data-driven layout.

## Implementation Plan

### Phase 1: Environment & Shadcn Setup
- [ ] Initialize Shadcn/UI in the project.
- [ ] **Step: Identify & Install Components**
  - Install: `navigation-menu`, `input`, `button`, `badge`, `card`, `tabs`, `avatar`, `separator`, `scroll-area`, `tooltip`.

### Phase 2: Data Architecture & Mocking
- [ ] Create `types/property.ts` based on the spec.
- [ ] **Step: Generate Mock Data**
  - Create `lib/mock-data.ts`.
  - Generate **25 unique property objects**.
  - Each property must have an array of 3-5 image URLs.
  - Distribute items across "Featured" (at least 6) and "Market" (at least 19) categories.

### Phase 3: Component Library
- [ ] Implement `Header` component with navigation and profile actions.
- [ ] Implement `Hero` component with the stylized search bar and pill filters.
- [ ] Implement `PropertyCard` component:
  - Add logic to use `images[0]` as the background/cover.
  - Create variants for `featured` (large) and `standard` (compact) sizes.
  - Include icons for beds, baths, and area.

### Phase 4: Page Assembly
- [ ] Build the main layout in `app/page.tsx`.
- [ ] Assemble "Featured Collections" section (Grid 1x1 mobile, 1x2 desktop).
- [ ] Assemble "New in Market" section (Grid 1x1 mobile, 2x2 tablet, 4x4 desktop).
- [ ] Implement the "Load More" button at the bottom.

### Phase 5: Polish & Validation
- [ ] Apply teal/teal-dark color palette from the design.
- [ ] Ensure all 25 mock properties are accessible (via filtering or scrolling).
- [ ] Verify image cover logic: Ensure only the first image in the array is rendered on the main feed.
- [ ] Responsive testing (Mobile -> Desktop).
