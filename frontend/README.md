# Kanban Board

A modern, elegant single-board Kanban application built with Next.js and TypeScript. Manage your tasks with an intuitive drag-and-drop interface.

## Features

- 5 renameable columns for organizing workflow
- Drag-and-drop cards between columns
- Add and delete cards
- Edit card titles and details
- Rename columns with click-to-edit
- Responsive design (desktop, tablet, mobile)
- Smooth animations and transitions
- Accessible UI with keyboard navigation and ARIA labels
- No server required - fully client-rendered

## Tech Stack

- **Framework**: Next.js 15.x with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom color palette
- **Drag & Drop**: @dnd-kit/core and @dnd-kit/sortable
- **Testing**: Vitest (unit), Playwright (E2E)
- **Code Quality**: ESLint, Prettier

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

Build for production:
```bash
npm run build
npm start
```

## Testing

Run unit tests:
```bash
npm run test
```

Run unit tests in watch mode:
```bash
npm run test:watch
```

Run end-to-end tests:
```bash
npm run test:e2e
```

Run E2E tests in headed mode (interactive):
```bash
npm run test:e2e:headed
```

## Code Quality

Check code quality:
```bash
npm run lint
```

Format code:
```bash
npm run format
```

## Color Scheme

- Accent Yellow: `#ecad0a` - accents and highlights
- Blue Primary: `#209dd7` - links and secondary actions
- Purple Secondary: `#753991` - primary actions and buttons
- Dark Navy: `#032147` - headings and main text
- Gray Text: `#888888` - supporting text and labels

## Usage

### Adding a Card

1. Click the "+ Add Card" button at the bottom of any column
2. Enter a card title (required)
3. Optionally add details
4. Click "Add Card" to save

### Renaming a Column

1. Click on the column title
2. Edit the name in the input field
3. Press Enter or click "Save"
4. Press Escape to cancel

### Moving Cards

1. Click and drag a card to move it
2. Drop it in the same column to reorder
3. Drop it in a different column to move it

### Deleting a Card

1. Hover over a card and click the delete button
2. Confirm the deletion when prompted

## Keyboard Navigation

- **Tab**: Navigate between interactive elements
- **Enter**: Activate buttons or save changes
- **Escape**: Cancel editing or dismiss dialogs
- **Space**: Activate buttons

## Accessibility

The application includes:

- Full keyboard navigation support
- ARIA labels and roles for screen readers
- Focus indicators for all interactive elements
- Semantic HTML structure
- Color contrast compliance with WCAG AA standards
- Alert roles for error messages

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Project Structure

```
frontend/
├── src/
│   ├── app/              # Next.js app directory
│   │   ├── page.tsx      # Home page
│   │   ├── layout.tsx    # Root layout
│   │   └── globals.css   # Global styles
│   ├── components/       # Reusable React components
│   │   ├── Board.tsx
│   │   ├── Column.tsx
│   │   ├── Card.tsx
│   │   ├── Button.tsx
│   │   └── Input.tsx
│   ├── hooks/            # Custom React hooks
│   │   └── useBoardState.ts
│   ├── types/            # TypeScript type definitions
│   │   └── index.ts
│   ├── data/             # Static data
│   │   └── dummyData.ts
│   └── __tests__/        # Unit tests
├── e2e/                  # End-to-end tests
├── public/               # Static assets
└── package.json
```

## Performance

The application is optimized for performance:

- Client-side rendering with Next.js
- Efficient state management with React hooks
- Minimal re-renders through proper component structure
- Smooth CSS transitions and animations
- Optimized bundle size with tree-shaking

## Limitations (MVP)

- No data persistence (state resets on page refresh)
- No user authentication or management
- Single board only
- No archive or filtering features

## Future Enhancements

- Data persistence (localStorage or backend)
- Multiple boards and user management
- Archive functionality
- Search and filtering
- Card labels and priority
- Dark mode support
- Export/import board data

## License

MIT

## Contributing

For development, ensure code follows the project standards:

1. Run `npm run lint` before committing
2. Run `npm run test` to verify tests pass
3. Format code with `npm run format`
4. Keep components simple and focused
