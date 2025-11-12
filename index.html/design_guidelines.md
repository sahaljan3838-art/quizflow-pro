# Quiz App Design Guidelines

## Design Approach
**System**: Material Design principles adapted for educational applications
**Rationale**: Content-rich quiz interface requires clear visual hierarchy, strong feedback patterns, and systematic organization of dense information.

## Typography System
- **Primary Font**: Inter (Google Fonts) - clean, readable for question text
- **Secondary Font**: Outfit (Google Fonts) - modern, friendly for headings
- **Hierarchy**:
  - Page Titles: text-4xl/font-bold
  - Section Headers: text-2xl/font-semibold
  - Question Text: text-xl/font-medium
  - Body/Options: text-base/font-normal
  - Metadata (timer, score): text-sm/font-medium

## Layout & Spacing System
**Core Spacing Units**: Tailwind 4, 6, 8, 12, 16 (consistent rhythm)
- Container: max-w-7xl mx-auto px-6
- Section Padding: py-12 (mobile), py-16 (desktop)
- Card Padding: p-6 to p-8
- Element Spacing: gap-4 (tight), gap-6 (standard), gap-8 (loose)

## Component Library

### Navbar (Fixed Top)
- Height: h-16
- Layout: Flex justify-between with logo left, nav links center, results icon right
- Sticky positioning with subtle shadow on scroll
- Mobile: Hamburger menu with slide-out drawer

### Home Page - Category Grid
- 2x2 grid on desktop (grid-cols-2 gap-6), single column mobile
- Each category card:
  - Aspect ratio: aspect-[4/3]
  - Large icon/illustration at top
  - Category name (text-2xl)
  - Exam count badge (e.g., "4 Papers")
  - Hover: Lift effect with shadow transition
  - Click: Navigate to subcategory page

### Category/Subcategory Page
- Header section with category name and description (py-8)
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Subcategory cards:
  - Compact design (p-6)
  - Subject name (text-xl)
  - "50 Questions • 60 Minutes" metadata
  - "Start Quiz" button (full width)
  - Progress indicator if quiz attempted (e.g., "Last attempt: 42/50")

### Quiz Interface (Full-Screen Focus)
**Layout Structure**:
- Top bar: Timer (left) | Progress "25/50" (center) | Exit (right) - h-16, fixed
- Main area: Question card centered (max-w-3xl mx-auto)
- Bottom bar: Previous/Next/Submit buttons - h-20, fixed

**Question Card**:
- White card with shadow (p-8)
- Question number badge top-left (e.g., "Q.15")
- Question text (mb-6, leading-relaxed)
- Options grid: Single column, gap-3
  - Each option: Full-width button (p-4)
  - Border design with rounded corners (rounded-lg)
  - Active state: Bold border, subtle background
  - Selected state: Distinct visual treatment

**Progress Bar**:
- Full-width, positioned below top bar
- Height: h-2
- Smooth transition on progress updates

**Timer**:
- Prominent display (text-2xl)
- Warning state at <10 minutes (visual indicator)
- Critical state at <5 minutes (pulsing effect)

### Results Page
**Header Section** (bg-gradient, py-12):
- Score circle (large, centered): "42/50"
- Percentage below: "84%"
- Time taken and date

**Detailed Breakdown** (max-w-4xl mx-auto):
- Stats cards row (grid-cols-3):
  - Correct answers (with icon)
  - Incorrect answers
  - Unanswered
- Question review list:
  - Accordion-style expandable items
  - Each item shows: Question number, user answer, correct answer, status icon
  - Incorrect answers highlighted
  - Expandable to show full question text

**Action Buttons**:
- "Retake Quiz" (primary)
- "View All Results" (secondary)
- "Back to Categories" (tertiary)

### Results History Page
- Table/card layout with filters (by category, date)
- Each result entry:
  - Category + Subcategory name
  - Score badge
  - Date and time taken
  - "View Details" link

## Responsive Breakpoints
- Mobile: <768px (single column, stacked elements)
- Tablet: 768-1024px (2 columns where applicable)
- Desktop: >1024px (full multi-column layouts)

## Interactive States
- Buttons: Subtle scale on hover (scale-105), pressed state (scale-95)
- Cards: Shadow lift on hover (shadow-md → shadow-lg)
- Focus states: 2px ring for keyboard navigation
- Loading states: Skeleton screens for quiz loading

## Navigation Patterns
- Breadcrumbs on category/quiz pages: Home > ACCA > FA1
- Back button always visible in quiz interface
- Modal confirmation for quiz exit/submission

## Images
**Home Page Hero** (Optional but Recommended):
- Illustration of students/education theme
- Height: 40vh on desktop
- Overlay: Semi-transparent with welcome text centered

**Category Cards**:
- Icon-based graphics representing each exam type
- Simple, flat design style
- Consistent size across all cards

No elaborate hero imagery needed beyond home page; focus remains on functional clarity for quiz-taking experience.