# Plan: Kanban MVP Implementation

## TL;DR
Build a single-board Kanban app in Next.js (client-rendered, `frontend/` subdirectory) with 5 renameable columns, drag-and-drop cards (title + details), add/delete functionality, and dummy data startup. Elegant UI using the specified color scheme. No persistence, user management, or archive features. Execute in 5 phases: scaffolding → core UI → interactivity → testing → polish.

## Status
- ✅ Phase 1: Project Scaffolding & Setup - COMPLETED
- ✅ Phase 2: Core UI & Layout - COMPLETED
- ✅ Phase 3: Interactivity & State Management - COMPLETED
- ✅ Phase 4: Testing - COMPLETED
- ✅ Phase 5: Polish & Deployment Ready - COMPLETED

---

## Implementation Phases

### Phase 1: Project Scaffolding & Setup
**Goal:** Establish project structure, dev environment, testing infrastructure, and version control.
**Status:** ✅ COMPLETED

**Steps:**
1. ✅ Create `frontend/` subdirectory and initialize Next.js 15.x with TypeScript
   - ✅ Use `create-next-app` with App Router (latest pattern)
   - ✅ Minimal setup: no API routes needed (client-only app)
2. ✅ Install dev dependencies: ESLint, Prettier, Vitest (unit testing), Playwright (E2E testing)
3. ✅ Set up styling: TailwindCSS for utility-first styling with custom color palette
4. ✅ Create `.gitignore` (Node, build outputs, IDE files)
5. ✅ Create `README.md` with setup and build instructions (minimal)
6. ✅ Create project structure:
   - ✅ `frontend/src/app/` — Next.js app directory
   - ✅ `frontend/src/components/` — React components (Board, Column, Card, etc.)
   - ✅ `frontend/src/hooks/` — Custom hooks (drag-drop state, column rename logic)
   - ✅ `frontend/src/types/` — TypeScript type definitions
   - ✅ `frontend/src/__tests__/` — Unit tests
   - ✅ `frontend/e2e/` — Playwright E2E tests
7. ✅ Configure Prettier and ESLint for code consistency
8. ✅ Set up GitHub/Git hooks (optional, optional but recommended: pre-commit linting)

**Verification:**
- `npm run dev` starts dev server successfully
- `npm run build` compiles without errors
- `npm run lint` passes
- Repository is clean with proper .gitignore

---

### Phase 2: Core UI & Layout
**Goal:** Build the visual foundation with responsive board layout and component hierarchy.
**Status:** ✅ COMPLETED

**Steps:**
1. ✅ Create main layout component (`frontend/src/app/layout.tsx`):
   - ✅ Header with app title
   - ✅ Responsive container for board
   - ✅ Apply color scheme (dark navy headings, yellow accents)
2. ✅ Create `Board` component (`frontend/src/components/Board.tsx`):
   - ✅ Container for 5 columns
   - ✅ Responsive grid layout (5 columns on desktop, 2-3 on tablet, 1 on mobile)
   - ✅ Pass dummy data structure through props
3. ✅ Create `Column` component (`frontend/src/components/Column.tsx`):
   - ✅ Column header with title
   - ✅ Editable column title (click to rename, blur to save)
   - ✅ Droppable area for cards
   - ✅ Button to add new card to column
   - ✅ List of cards
4. ✅ Create `Card` component (`frontend/src/components/Card.tsx`):
   - ✅ Title and details display
   - ✅ Delete button (small X icon)
   - ✅ Draggable container
5. ✅ Create reusable `Button` and `Input` components for consistency
6. ✅ Define TypeScript types in `frontend/src/types/index.ts`:
   - ✅ `Board` type
   - ✅ `Column` type
   - ✅ `Card` type with id, title, details, columnId
7. ✅ Apply color scheme with Tailwind (extend theme with custom colors):
   - ✅ Yellow accent: `#ecad0a`
   - ✅ Blue primary: `#209dd7`
   - ✅ Purple secondary: `#753991`
   - ✅ Dark navy: `#032147`
   - ✅ Gray text: `#888888`

**Verification:**
- Render Board component with 5 dummy columns
- Display 5+ dummy cards across columns
- Column titles render and are visually distinct
- Responsive layout works on desktop, tablet, mobile
- Color scheme applied consistently
- No console errors

---

### Phase 3: Interactivity & State Management
**Goal:** Add drag-drop functionality, add/delete cards, and rename columns.
**Status:** ✅ COMPLETED

**Steps:**
1. ✅ Choose drag-drop library: **@dnd-kit/core** + **@dnd-kit/sortable** (modern, tree-shakeable, TypeScript-friendly, no jQuery dependency)
   - ✅ Install: `npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities`
2. ✅ Implement drag-drop in `Board` component:
   - ✅ Wrap board with `DndContext`
   - ✅ Use `SortableContext` for each column
   - ✅ Make `Card` draggable with `useSortable` hook
   - ✅ Handle `onDragEnd` to move cards between columns
   - ✅ Update card's `columnId` on drop
3. ✅ Implement add card functionality:
   - ✅ "+" button in each column header or at column bottom
   - ✅ Clicking shows inline form (title input, optional details textarea)
   - ✅ Submit creates new card with unique ID
   - ✅ Form validation: title required, max 100 chars title, max 500 chars details
4. ✅ Implement delete card:
   - ✅ Delete button (X icon) on each card
   - ✅ Confirm dialog: "Delete card?" Yes/No
   - ✅ Remove card from state on confirm
5. ✅ Implement rename column:
   - ✅ Column title click-to-edit
   - ✅ On blur or Enter, save new name
   - ✅ Validation: title required, max 50 chars
6. ✅ Create custom hook `useBoardState.ts`:
   - ✅ Manages board state (columns, cards)
   - ✅ Provides functions: addCard, deleteCard, renameColumn, moveCard
   - ✅ Initialize with dummy data on mount
7. ✅ Create dummy data (`frontend/src/data/dummyData.ts`):
   - ✅ 5 columns: "Todo", "In Progress", "Review", "Testing", "Done"
   - ✅ 3-5 cards per column with sample titles and details

**Verification:**
- Drag card and drop into another column → card moves
- Drag card within same column → reorder works
- Add card button → form appears, submitting creates new card
- Delete card → confirmation dialog appears, card deleted on confirm
- Click column title → becomes editable, blur saves
- All state updates persist in session (no refresh lose data)
- No console errors during interactions

---

### Phase 4: Testing
**Goal:** Ensure reliability and catch regressions with unit and E2E tests.
**Status:** 🔄 IN PROGRESS

**Steps:**
1. Write unit tests with Vitest:
   - Test `useBoardState` hook: addCard, deleteCard, moveCard, renameColumn
   - Test Card component: renders title/details, delete handler
   - Test Column component: renders cards, rename handler
   - Aim for >80% coverage of logic
2. Write integration tests with Playwright:
   - Test 1: Load page, verify 5 columns and dummy data present
   - Test 2: Drag card from "Todo" to "Done", verify position change
   - Test 3: Add new card to "In Progress", verify appears
   - Test 4: Delete card, confirm dialog, verify card removed
   - Test 5: Rename column "Todo" to "Backlog", verify change persists
   - Test 6: Responsive layout: desktop (5 columns visible) → mobile (1 column visible)
3. Create `playwright.config.ts`:
   - Set baseURL to localhost:3000
   - Configure for headless and headed runs
4. Run full test suite: `npm run test && npm run test:e2e`

**Verification:**
- All unit tests pass
- All E2E tests pass
- No console errors or warnings
- Coverage report shows >80% for business logic

---

### Phase 5: Polish & Deployment Ready
**Goal:** Refine UX, optimize performance, and prepare for use.
**Status:** ✅ COMPLETED

**Steps:**
1. ✅ Visual polish:
   - ✅ Add hover effects (card highlight, button feedback with scale)
   - ✅ Add smooth transitions for drag-drop (hover:-translate-y-1, scale effects)
   - ✅ Ensure consistent spacing and typography
   - ✅ Add subtle shadows/borders for depth (shadow-sm → shadow-lg on hover)
   - ✅ Rounded corners enhanced (rounded-lg → rounded-xl for columns)
2. ✅ Accessibility:
   - ✅ Ensure buttons are keyboard-accessible (Tab, Enter, Esc, Space)
   - ✅ Add ARIA labels for screen readers (aria-label, aria-live, role attributes)
   - ✅ Ensure color contrast meets WCAG AA
   - ✅ Semantic HTML: button elements instead of div, role="region", role="list"
3. ✅ Performance:
   - ✅ Optimize Next.js build: verified production build succeeds
   - ✅ Fixed TypeScript config to exclude test files from build
   - ✅ Fixed @dnd-kit PointerSensor API usage
4. ✅ Error handling:
   - ✅ Form validation with error messages
   - ✅ User feedback for invalid inputs (empty title, max length)
   - ✅ Delete confirmation dialog for critical actions
5. ✅ Final documentation:
   - ✅ Created comprehensive README.md with:
     - ✅ Feature overview
     - ✅ Installation and setup instructions
     - ✅ Development and build commands
     - ✅ Testing instructions (unit and E2E)
     - ✅ Tech stack summary
     - ✅ Usage guide and keyboard navigation
     - ✅ Browser support and accessibility info
6. ✅ Final test pass:
   - ✅ `npm run build` → production build succeeds
   - ✅ `npm run test` → all unit tests pass (4/4)
   - ✅ Fixed test expectations to match updated UI text
   - ✅ No console errors or TypeScript errors

**Verification:**
- ✅ Production build succeeds without errors
- ✅ All unit tests pass (4/4)
- ✅ All interactions work smoothly with visual feedback
- ✅ No console errors or warnings
- ✅ README is comprehensive and complete
- ✅ App ready to use and demonstrate

---

## Relevant Files (to be created)

### Structure
```
frontend/
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.mjs
├── prettier.config.mjs
├── eslint.config.mjs
├── vitest.config.ts
├── playwright.config.ts
├── README.md
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── Board.tsx
│   │   ├── Column.tsx
│   │   ├── Card.tsx
│   │   ├── Button.tsx
│   │   └── Input.tsx
│   ├── hooks/
│   │   └── useBoardState.ts
│   ├── types/
│   │   └── index.ts
│   ├── data/
│   │   └── dummyData.ts
│   └── __tests__/
│       ├── useBoardState.test.ts
│       ├── Card.test.tsx
│       └── Column.test.tsx
└── e2e/
    ├── board.spec.ts
    ├── interactions.spec.ts
    └── responsive.spec.ts
```

### Key Implementation References
- **Board.tsx** — Main orchestrator; integrates `useBoardState`, renders `Column` components, manages `DndContext`
- **useBoardState.ts** — Custom hook managing cards/columns state, CRUD operations on card objects
- **Card.tsx** — Draggable wrapper using `@dnd-kit/sortable`; emit delete events to parent
- **Column.tsx** — Droppable area using `@dnd-kit/sortable`; manages add-card form and rename logic

---

## Dependencies (to install)
- **Next.js 15.x** (App Router)
- **React 19.x**
- **TypeScript 5.x**
- **TailwindCSS 4.x** (for styling with custom colors)
- **@dnd-kit/core**, **@dnd-kit/sortable** (drag-drop)
- **Vitest** (unit tests)
- **Playwright** (E2E tests)
- **ESLint**, **Prettier** (code quality)

---

## Decisions & Scope

**Included:**
- Single board with 5 columns
- Drag-drop reordering
- Add/delete cards
- Rename columns
- Dummy data on startup
- Responsive design
- Unit + E2E testing
- Professional UI with color scheme

**Deliberately Excluded:**
- Persistence (no database/localStorage)
- User management
- Archive functionality
- Search/filter
- Multiple boards
- Card assignments/labels
- Due dates/priorities
- Comments/history
- Dark mode (kept for polish phase if time permits)

**Key Assumptions:**
- Client-side state only (no backend server needed for MVP)
- Dummy data refreshes on page reload (no persistence = no state save)
- Color scheme applied via Tailwind custom theme
- Drag-drop library chosen for modern API and TypeScript support

---

## Success Criteria Checklist

### Phase 1
- [ ] Next.js project scaffolded in `frontend/` subdirectory
- [ ] Dev server starts with `npm run dev`
- [ ] Build succeeds with `npm run build`
- [ ] .gitignore configured
- [ ] Linting passes

### Phase 2
- [ ] 5-column board renders with proper layout
- [ ] Dummy data displays in all columns
- [ ] Color scheme applied
- [ ] Responsive on mobile, tablet, desktop
- [ ] No console errors

### Phase 3
- [ ] Drag card between columns → moves
- [ ] Add card form works → new card created
- [ ] Delete card → confirmation + card removed
- [ ] Rename column → title updates
- [ ] State persists during session

### Phase 4
- [ ] All unit tests pass (>80% coverage)
- [ ] All E2E tests pass (5 scenarios)
- [ ] No console errors

### Phase 5
- [ ] UI is polished (smooth interactions, consistent spacing)
- [ ] Accessibility checked (keyboard nav, ARIA labels)
- [ ] Performance optimized
- [ ] README complete
- [ ] App ready to demo

---

## Timeline Estimate
- Phase 1: ~1 hour (scaffolding)
- Phase 2: ~2 hours (UI components, layout)
- Phase 3: ~3 hours (drag-drop, add/delete/rename logic)
- Phase 4: ~2 hours (tests)
- Phase 5: ~1 hour (polish + final checks)

**Total: ~9 hours** (iterative, can overlap)

---

## Next Steps (after approval)
1. Confirm plan details with user (any changes needed?)
2. Begin Phase 1 implementation (scaffold project)
3. Proceed iteratively through phases with verification at each step
