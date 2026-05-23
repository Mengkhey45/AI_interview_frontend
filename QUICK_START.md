# InterviewAI - Quick Start Guide

## 🚀 Get Running in 5 Minutes

### 1. Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The app automatically opens at `http://localhost:5173`

### 2. Login with Demo Credentials

```
Email: demo@example.com
Password: password
```

### 3. Explore the App

You now have full access to:
- Dashboard with metrics
- Job management system
- Candidate pipeline
- Interview scheduling
- Evaluation reports
- Analytics dashboard
- Team management
- Settings and admin panel

---

## 📁 Project Structure Overview

```
src/
├── pages/              → All page components
├── components/         → Reusable UI components
├── stores/            → State management (Zustand)
├── types/             → TypeScript definitions
├── utils/             → Helper functions
├── mocks/             → Mock data for development
└── styles/            → Global CSS
```

---

## 🎨 Key Features

### Dashboard
- View recruitment metrics
- See active interviews
- Check candidate scores
- Quick action buttons

### Job Management
- Create job postings
- Configure interview rubrics
- Set required skills
- Publish or draft jobs

### Candidates
- Track candidate status
- View scores and notes
- Filter by job and status
- Search candidates

### Interviews
- Schedule interviews
- Track progress
- Generate AI questions
- Record transcripts

### Evaluations
- View AI-generated scores
- Check skill analysis
- Read hiring recommendations
- Export reports

---

## 🔧 Development

### Available Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Lint code
pnpm lint
```

### File Changes

The app supports **Hot Module Replacement (HMR)**. When you save a file, the browser automatically refreshes with your changes—no manual reload needed!

---

## 🎯 Common Tasks

### Add a New Page

1. Create file: `src/pages/MyNewPage.tsx`
2. Add to routing in `src/App.tsx`
3. Add navigation in `src/components/common/Sidebar.tsx`

```typescript
// Example page
export default function MyNewPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">My New Page</h1>
      {/* Your content here */}
    </div>
  );
}
```

### Add a New Store

1. Create file: `src/stores/myStore.ts`
2. Use Zustand pattern:

```typescript
import { create } from 'zustand';

export const useMyStore = create((set) => ({
  items: [],
  fetchItems: async () => {
    // Fetch data
    set({ items: [] });
  },
}));
```

### Update Styling

The app uses Tailwind CSS. Common utilities:
- `p-4` - Padding
- `text-lg` - Font size
- `bg-blue-600` - Background color
- `hover:bg-blue-700` - Hover state
- `dark:bg-gray-800` - Dark mode
- `md:grid-cols-2` - Responsive columns

See [Tailwind Docs](https://tailwindcss.com/docs)

### Connect to Real API

Replace mock data calls in stores:

```typescript
// In src/stores/jobStore.ts
fetchJobs: async () => {
  // OLD: const jobs = mockJobs;
  // NEW: Call your API
  const response = await fetch('/api/jobs');
  const jobs = await response.json();
  set({ jobs });
}
```

---

## 🌙 Dark Mode

Dark mode is built-in! Users can toggle via the header button. Preference is saved to localStorage.

To use dark mode styles:
```html
<!-- Light mode (default) -->
<div className="bg-white text-black">

<!-- Dark mode -->
<div className="dark:bg-gray-800 dark:text-white">
```

---

## 📱 Responsive Design

The app is mobile-responsive using Tailwind breakpoints:

```
sm:  640px
md:  768px
lg:  1024px
xl:  1280px
```

Example:
```html
<!-- 1 column on mobile, 2 on tablet, 3 on desktop -->
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
```

---

## 📦 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Build
pnpm build

# Drag dist/ folder to Netlify
# Or connect your GitHub repo
```

### Deploy to Your Server

```bash
# Build
pnpm build

# Upload dist/ folder to server
# Point your web server to dist/index.html
```

---

## 🧪 Using Mock Data

All data is currently mocked in `src/mocks/mockData.ts`. This allows:
- ✅ Development without backend
- ✅ Testing UI components
- ✅ Prototyping features
- ✅ Easy transition to real API

When you have a backend API, simply update the store functions to call your endpoints instead of using mock data.

---

## 🔐 Authentication

The auth flow:
1. User submits email/password
2. `useAuthStore.login()` is called
3. Authentication is verified
4. User is stored in global state
5. User is redirected to `/dashboard`

To integrate with real auth:
1. Update `src/stores/authStore.ts`
2. Call your auth API endpoint
3. Store JWT token securely
4. Add token to API requests

---

## 🎓 Tips & Tricks

### 1. Use Browser DevTools
```
Press F12 to open DevTools
- Console: Check for errors/logs
- Network: Monitor API calls
- React DevTools: Inspect components
```

### 2. React DevTools Extension
Install from [Chrome Web Store](https://chrome.google.com/webstore)
- Inspect component hierarchy
- View and edit state
- Track re-renders

### 3. TypeScript IntelliSense
Your IDE will suggest:
- Available props
- Function parameters
- Object properties
- Enum values

### 4. Mock Data Locations
- Jobs: `src/mocks/mockData.ts` → `mockJobs`
- Candidates: → `mockCandidates`
- Interviews: → `mockInterviews`
- Evaluations: → `mockEvaluationReports`

### 5. Common UI Components

Available components ready to use:
- Buttons, inputs, modals
- Cards, lists, grids
- Notifications, tooltips
- Spinners, skeletons
- Tables, forms

### 6. Utility Functions

Use helpers from `src/utils/index.ts`:
```typescript
import { formatDate, cn, calculatePercentage } from '@/utils';

// Format dates
formatDate(new Date())

// Combine class names
className={cn('p-4', condition && 'bg-blue-600')}

// Calculate percentages
const percentage = calculatePercentage(75, 100) // 75%
```

---

## 🐛 Debugging

### Check Console Errors
```
Press F12 → Console tab
```

### Add Debug Logs
```typescript
console.log('[v0] Variable:', variable);
```

### Clear Local Storage
```javascript
localStorage.clear()
```

### Force Refresh
```
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (Mac)
```

---

## 📞 Help & Support

### Common Issues

**Q: App won't start**
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm dev
```

**Q: Styles not showing**
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server
- Check Tailwind config

**Q: TypeScript errors**
- Check `src/types/index.ts` for correct types
- Hover over error to see details
- Use type assertions if needed: `data as JobType`

**Q: Hot reload not working**
- Save file again
- Restart dev server
- Check file path correctness

---

## 🎉 You're Ready!

Start building features with:
1. **Pages** - Add new routes in `src/pages/`
2. **Components** - Create reusable UI in `src/components/`
3. **State** - Manage state with Zustand stores
4. **Types** - Define data structures in `src/types/`
5. **Utils** - Share helper functions in `src/utils/`

Happy coding! 🚀

---

## 📚 Learn More

- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zustand Docs](https://github.com/pmndrs/zustand)
- [Vite Guide](https://vitejs.dev/guide/)
- [React Router](https://reactrouter.com/)
