# InterviewAI - AI-Powered Recruitment SaaS Platform

A modern, full-featured recruitment SaaS platform built with React, TypeScript, Tailwind CSS, and Zustand. This frontend provides a comprehensive interface for managing jobs, candidates, interviews, and evaluations with AI-powered features.

## Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + CSS Modules
- **State Management**: Zustand
- **Routing**: React Router v7
- **Icons**: Lucide React
- **Package Manager**: pnpm

## Project Structure

```
src/
├── pages/                      # Page components organized by feature
│   ├── LandingPage.tsx        # Public landing page
│   ├── DashboardPage.tsx      # Main dashboard
│   ├── auth/                  # Authentication pages
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── ForgotPasswordPage.tsx
│   │   └── ResetPasswordPage.tsx
│   ├── jobs/                  # Job management pages
│   │   ├── JobsPage.tsx
│   │   ├── JobDetailPage.tsx
│   │   └── CreateJobPage.tsx
│   ├── candidates/            # Candidate management pages
│   │   ├── CandidatesPage.tsx
│   │   └── CandidateDetailPage.tsx
│   ├── interviews/            # Interview management pages
│   │   ├── InterviewsPage.tsx
│   │   └── InterviewDetailPage.tsx
│   ├── evaluations/           # Evaluation pages
│   │   └── EvaluationPage.tsx
│   ├── analytics/             # Analytics & insights
│   │   └── AnalyticsPage.tsx
│   ├── team/                  # Team management
│   │   └── TeamPage.tsx
│   ├── settings/              # Settings
│   │   └── SettingsPage.tsx
│   └── admin/                 # Admin panel
│       └── AdminPage.tsx
├── components/                # Reusable components
│   ├── common/               # Common/layout components
│   │   ├── AppLayout.tsx
│   │   ├── AuthLayout.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   └── NotificationContainer.tsx
│   ├── auth/                 # Auth-specific components
│   ├── dashboard/            # Dashboard components
│   ├── jobs/                 # Job-related components
│   ├── candidates/           # Candidate-related components
│   ├── interviews/           # Interview-related components
│   ├── evaluations/          # Evaluation-related components
│   ├── analytics/            # Analytics components
│   ├── team/                 # Team components
│   └── settings/             # Settings components
├── stores/                    # Zustand state management
│   ├── authStore.ts          # Authentication state
│   ├── jobStore.ts           # Jobs state
│   ├── candidateStore.ts     # Candidates state
│   ├── interviewStore.ts     # Interviews state
│   └── uiStore.ts            # UI state (theme, notifications, etc)
├── hooks/                     # Custom React hooks
│   ├── useAuth.ts
│   ├── useJobs.ts
│   └── ... (feature-specific hooks)
├── types/                     # TypeScript type definitions
│   └── index.ts              # All types and interfaces
├── utils/                     # Utility functions
│   └── index.ts              # Helper functions for dates, strings, validation, etc
├── mocks/                     # Mock data for development
│   └── mockData.ts           # All mock data for features
├── styles/                    # Global styles
│   └── globals.css           # Tailwind imports and custom CSS
├── assets/                    # Static assets
│   ├── images/
│   └── icons/
├── App.tsx                   # Main app component with routing
└── main.tsx                  # React entry point
```

## Key Features

### 1. **Authentication System**
- Login/Registration with email
- Password reset functionality
- User profile management
- Role-based access control (Recruiter, Interviewer, Admin)

### 2. **Job Management**
- Create, edit, and publish job postings
- Job status tracking (Draft, Published, Closed)
- Skills management per job
- Interview rubric configuration
- Question templates

### 3. **Candidate Pipeline**
- Candidate profiles with resume viewing
- Status tracking (New, Screening, Interviewing, Offered, Hired, Rejected)
- Candidate search and filtering
- Notes and communication history
- Score tracking

### 4. **AI Interview System**
- Schedule and manage interviews
- AI-generated interview questions
- Support for AI, Human, and Hybrid interviews
- Real-time transcription capability
- Interview progress tracking
- Interview timer

### 5. **Evaluation & Scoring**
- AI-powered candidate scoring
- Skill analysis with proficiency levels
- Comprehensive evaluation reports
- Hiring recommendations
- Confidence scores
- PDF export capability

### 6. **Analytics Dashboard**
- Hiring metrics and KPIs
- Interview completion rates
- Candidate score trends
- AI confidence metrics
- Recruiter activity analytics
- Time-to-hire tracking

### 7. **Team Collaboration**
- Invite team members
- Role-based permissions (Recruiter, Interviewer, Admin)
- Team member management
- Activity tracking

### 8. **Responsive UI/UX**
- Mobile-first design
- Dark/Light mode support
- Accessibility-friendly
- Smooth animations and transitions
- Real-time notifications
- Clean, intuitive navigation

## State Management (Zustand)

The application uses Zustand for global state management with separate stores for each feature:

```typescript
// Example usage
import { useAuthStore } from './stores/authStore';
import { useJobStore } from './stores/jobStore';

function MyComponent() {
  const { user, isAuthenticated, login } = useAuthStore();
  const { jobs, createJob } = useJobStore();
  
  // Use the state and actions
}
```

## Mock Data

The application includes comprehensive mock data in `src/mocks/mockData.ts`:
- 3 sample jobs with full details
- 6 sample candidates at various pipeline stages
- 3 sample interviews
- 2 sample evaluation reports
- Dashboard statistics
- Team members
- Notifications

**To integrate with a backend API**, simply replace the mock API calls in the stores with real API endpoints.

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

The app will be available at `http://localhost:3000`

### Demo Credentials

```
Email: demo@example.com
Password: password
```

## Styling & Theming

The application uses Tailwind CSS with a custom color system:

- **Primary Color**: Blue (#3B82F6)
- **Secondary Color**: Green (#10B981)
- **Accent Color**: Amber (#F59E0B)
- **Status Colors**: Green (Success), Red (Error), Yellow (Warning), Blue (Info)

Dark mode is supported using Tailwind's `dark:` prefix. Theme switching is handled by the UI store and persisted to localStorage.

## Component Architecture

### Layout Hierarchy
```
App
├── AuthLayout (for auth pages)
└── AppLayout (for authenticated pages)
    ├── Sidebar
    ├── Header
    ├── Main Content Area
    └── NotificationContainer
```

### Page Components
- Each page has full responsibility for its data fetching and state management
- Pages can compose multiple feature-specific components
- Data flows down as props; state updates flow up through callbacks

## Routing Structure

```
/                          → LandingPage
/login                     → LoginPage
/register                  → RegisterPage
/forgot-password          → ForgotPasswordPage
/reset-password/:token    → ResetPasswordPage

/dashboard                → DashboardPage

/jobs                     → JobsPage
/jobs/create              → CreateJobPage
/jobs/:id                 → JobDetailPage

/candidates               → CandidatesPage
/candidates/:id           → CandidateDetailPage

/interviews               → InterviewsPage
/interviews/:id           → InterviewDetailPage

/evaluations/:id          → EvaluationPage
/analytics                → AnalyticsPage
/team                     → TeamPage
/settings                 → SettingsPage
/admin                    → AdminPage
```

## Best Practices Implemented

✅ **Code Organization**
- Components split by feature/domain
- Single responsibility principle
- DRY (Don't Repeat Yourself)
- Clear naming conventions

✅ **Type Safety**
- Full TypeScript coverage
- Comprehensive type definitions
- Type-safe store actions

✅ **Performance**
- Component memoization where needed
- Efficient re-render optimization
- Lazy loading ready
- Image optimization

✅ **User Experience**
- Loading states on all async operations
- Error handling and user feedback
- Accessibility support (ARIA labels, semantic HTML)
- Responsive design
- Smooth animations

✅ **Maintainability**
- Centralized type definitions
- Utility functions for common tasks
- Mock data for easy testing
- Clear code comments where needed

## Integration with Backend

To connect this frontend to your backend:

1. **API Client Setup**: Create an `api/` folder with HTTP client utilities
2. **Replace Mock Calls**: Update store actions to call real API endpoints
3. **Authentication**: Implement JWT or your preferred auth method
4. **Error Handling**: Add global error handling middleware
5. **Data Validation**: Add request/response validation

Example:
```typescript
// Before (using mock data)
export const useJobStore = create((set) => ({
  fetchJobs: async () => {
    const jobs = mockJobs;
    set({ jobs });
  }
}))

// After (using real API)
export const useJobStore = create((set) => ({
  fetchJobs: async () => {
    const response = await apiClient.get('/api/jobs');
    set({ jobs: response.data });
  }
}))
```

## Development Workflow

1. **Create a new page**: Add to `src/pages/` following existing patterns
2. **Create components**: Add to `src/components/` organized by feature
3. **Add types**: Update `src/types/index.ts`
4. **Create store**: Add to `src/stores/` if needed
5. **Add utilities**: Add to `src/utils/` if reusable
6. **Test**: Use mock data, later integrate real API

## Deployment

```bash
# Build the app
pnpm build

# This generates a `dist/` folder ready for deployment
# Can be deployed to Vercel, Netlify, GitHub Pages, etc.
```

## Future Enhancements

- [ ] Real-time collaboration features
- [ ] Advanced video interview integration
- [ ] ML-powered candidate matching
- [ ] Email integration with candidates
- [ ] Custom reporting engine
- [ ] API documentation
- [ ] E2E tests with Cypress/Playwright
- [ ] Unit tests with Vitest
- [ ] Performance monitoring
- [ ] Advanced analytics dashboards

## License

This project is proprietary and confidential.

## Support

For issues, questions, or feature requests, contact the development team.
