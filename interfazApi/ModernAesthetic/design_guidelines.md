# Design Guidelines: Movie Management Platform

## Design Approach
**Reference-Based Approach** inspired by Netflix, IMDb, and modern streaming platforms. This entertainment-focused application prioritizes visual storytelling, cinematic aesthetics, and immersive user experience.

## Core Design Principles
- **Cinematic First**: Prioritize visual content with high-quality movie imagery
- **Content Hierarchy**: Guide users through discovery, personalization, and management
- **Effortless Interaction**: Intuitive favorites system and seamless navigation
- **Immersive Experience**: Dark, theatrical aesthetic that puts content center stage

## Typography System

**Font Families** (Google Fonts via CDN):
- Primary: 'Inter' (400, 500, 600, 700) - UI elements, body text, navigation
- Display: 'Playfair Display' (700) - Hero headlines, featured titles

**Hierarchy**:
- Hero Display: 4xl to 6xl (Playfair Display, font-bold)
- Page Headers: 3xl to 4xl (Inter, font-bold)
- Section Titles: xl to 2xl (Inter, font-semibold)
- Movie Titles: base to lg (Inter, font-medium)
- Body Text: sm to base (Inter, font-normal)
- Metadata/Labels: xs to sm (Inter, font-normal, reduced opacity)

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16, 20, 24**

**Container Strategy**:
- Full-width hero: w-full
- Content sections: max-w-7xl mx-auto px-4 md:px-6 lg:px-8
- Movie grids: gap-6 md:gap-8

**Grid System**:
- Movie Cards: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5
- Featured Content: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- User Dashboard: grid-cols-1 lg:grid-cols-3 (2/3 for main, 1/3 for sidebar)

## Page Structure & Components

### 1. Hero Section (70vh - 90vh)
Large backdrop image with gradient overlay. Includes search bar, genre quick filters, and featured movie spotlight.

**Elements**:
- Full-width backdrop image with dark gradient overlay (top-to-bottom)
- Centered search bar (max-w-2xl) with glass-morphism effect
- Genre filter pills below search
- Featured movie info card (floating, max-w-md, backdrop-blur)

### 2. Navigation
Sticky header with glass-morphism effect when scrolled.

**Components**:
- Logo/Brand (left)
- Search icon trigger (center-right)
- User avatar with dropdown (right)
- My Favorites link (right)
- Stats/Dashboard link (right)

### 3. Movie Grid Section
Primary content area with filtering and infinite scroll potential.

**Movie Card Components**:
- Aspect ratio: 2:3 (poster standard)
- Poster image with subtle hover scale (transform scale-105)
- Gradient overlay on hover revealing metadata
- Favorite heart icon (top-right, absolute positioning, backdrop-blur background)
- Title, year, rating display on hover
- Click opens detailed modal or navigates to detail page

### 4. Movie Detail View (Modal or Page)
Full-featured presentation of movie information.

**Layout**:
- Two-column layout on desktop (lg:grid-cols-5)
- Left column (2/5): Large poster image
- Right column (3/5): Movie metadata, description, stats
- Favorite button (prominent, with icon)
- Genre tags as pills
- Release year, duration, rating
- Full synopsis (max-w-prose)

### 5. User Dashboard
Statistics and personalized content.

**Sections**:
- User header with avatar, name, email
- Stats cards in grid (3 columns): Total Favorites, Top Genre, Movies This Month
- Favorite movies carousel/grid
- Genre preference chart (simple bar visualization)
- Recent activity feed

### 6. Favorites Page
Dedicated view for user's favorite movies.

**Layout**:
- Page header with total count
- Sort/filter options (by genre, year, rating)
- Same movie grid as main catalog
- Empty state with illustration when no favorites

### 7. User Management (Admin View)
Clean table/card interface for CRUD operations.

**Components**:
- User list with search/filter
- User cards with avatar, name, email, join date
- Action buttons (edit, delete)
- Add user modal/form
- Edit user form (slide-over or modal)

## Component Library

### Buttons
- Primary: Rounded-lg, px-6 py-3, font-medium, icon support
- Secondary: Outlined variant with border-2
- Icon buttons: p-2 md:p-3, rounded-full
- Favorite heart: Filled/outlined state with smooth transition

### Cards
- Movie cards: Rounded-xl, overflow-hidden, shadow-lg on hover
- Stat cards: Rounded-2xl, p-6 md:p-8, backdrop-blur effect
- User cards: Rounded-lg, p-4 md:p-6

### Forms
- Input fields: Rounded-lg, px-4 py-3, border focus:ring-2
- Search bar: Rounded-full, px-6 py-4, with icon, glass-morphism
- Select dropdowns: Match input styling
- Form groups: Space-y-4

### Modals/Dialogs
- Backdrop: Fixed overlay with backdrop-blur-sm
- Content: max-w-2xl to max-w-4xl, rounded-2xl, p-6 md:p-8
- Close button: Absolute top-4 right-4

### Icons
Use **Heroicons** (outline for default, solid for active states) via CDN.
- Search, heart, user, film, star, chart-bar, x-mark, pencil, trash, plus

## Images

**Required Images**:

1. **Hero Backdrop**: Large cinematic image (1920x1080), dark-toned movie scene or theater aesthetic. Should support text overlay.

2. **Movie Posters**: Standard 2:3 aspect ratio movie posters for all movie cards. Use placeholder service (e.g., via.placeholder.com/400x600) or actual TMDb poster URLs.

3. **User Avatars**: Circular profile images (100x100 minimum). Use placeholder service or default avatar icons.

4. **Empty States**: Illustration or icon for "No favorites yet" state. Simple, centered with supporting text.

5. **Featured Movie**: High-quality backdrop for hero section spotlight (1920x800).

**Image Treatment**:
- Rounded corners: rounded-lg for posters, rounded-xl for backdrops
- Hover effects: Subtle scale and shadow enhancement
- Loading states: Skeleton loaders with pulse animation
- Lazy loading for performance

## Interactions & Animations

**Minimal, purposeful animations**:
- Favorite heart: Scale and fill animation on click (transition-transform duration-200)
- Movie cards: Hover scale (scale-105) and shadow (transition-all duration-300)
- Modal entry: Fade + scale from 95% to 100% (duration-200)
- Search bar focus: Ring expansion (ring-2)
- Navigation: Sticky header fade-in on scroll

**NO complex scroll animations or parallax effects** - keep performance optimal.

## Accessibility
- Focus states on all interactive elements (ring-2)
- Keyboard navigation support
- ARIA labels for icon-only buttons
- Alt text for all images
- Sufficient contrast ratios (verify with dark mode in mind)
- Form labels and error messages clearly associated

## Responsive Breakpoints
- Mobile: Base styles, single column grids
- Tablet (md: 768px): 2-3 column grids, side-by-side layouts emerge
- Desktop (lg: 1024px): Full multi-column experience
- Large (xl: 1280px): Maximum grid density (5 columns for movies)

This design creates an immersive, cinema-inspired experience that celebrates visual content while maintaining excellent usability for managing movies, users, and favorites.