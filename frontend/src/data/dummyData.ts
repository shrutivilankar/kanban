import { Board } from '@/types';

export const dummyData: Board = {
  columns: [
    { id: 'col-1', title: 'Todo', cardIds: ['card-1', 'card-2', 'card-3'] },
    { id: 'col-2', title: 'In Progress', cardIds: ['card-4', 'card-5'] },
    { id: 'col-3', title: 'Review', cardIds: ['card-6', 'card-7'] },
    { id: 'col-4', title: 'Testing', cardIds: ['card-8', 'card-9'] },
    { id: 'col-5', title: 'Done', cardIds: ['card-10', 'card-11', 'card-12'] },
  ],
  cards: [
    {
      id: 'card-1',
      title: 'Design landing page',
      details: 'Create wireframes and mockups for the main landing page',
      columnId: 'col-1',
    },
    {
      id: 'card-2',
      title: 'Setup database',
      details: 'Configure PostgreSQL database and create initial schema',
      columnId: 'col-1',
    },
    {
      id: 'card-3',
      title: 'API authentication',
      details: 'Implement JWT-based authentication for API endpoints',
      columnId: 'col-1',
    },
    {
      id: 'card-4',
      title: 'Frontend components',
      details: 'Build React components for dashboard and user profile',
      columnId: 'col-2',
    },
    {
      id: 'card-5',
      title: 'Backend endpoints',
      details: 'Develop REST API endpoints for data management',
      columnId: 'col-2',
    },
    {
      id: 'card-6',
      title: 'Code review - API',
      details: 'Review API implementation and provide feedback',
      columnId: 'col-3',
    },
    {
      id: 'card-7',
      title: 'Frontend review',
      details: 'Review React components for code quality and performance',
      columnId: 'col-3',
    },
    {
      id: 'card-8',
      title: 'Unit tests - Backend',
      details: 'Write comprehensive unit tests for backend services',
      columnId: 'col-4',
    },
    {
      id: 'card-9',
      title: 'E2E tests',
      details: 'Create end-to-end tests for critical user workflows',
      columnId: 'col-4',
    },
    {
      id: 'card-10',
      title: 'Deploy staging',
      details: 'Deploy application to staging environment',
      columnId: 'col-5',
    },
    {
      id: 'card-11',
      title: 'Security audit',
      details: 'Complete security audit and vulnerability assessment',
      columnId: 'col-5',
    },
    {
      id: 'card-12',
      title: 'Documentation',
      details: 'Complete API and user documentation',
      columnId: 'col-5',
    },
  ],
};
