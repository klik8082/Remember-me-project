# Remember-Me Project

A sophisticated React Native (Expo) application for organizing items by location and verifying their presence on a customizable schedule. Built with TypeScript, Firebase Firestore, and Zustand.

## Architecture Overview

### Phase 1: Firebase Firestore Setup

**Data Schema:**
- **locations**: Hierarchical folder structure with materialized paths for breadcrumbs
- **items**: Items stored in locations with verification schedules
- **activity_log**: Audit trail of all item changes

**Firestore Indexes Required:**
- `items`: userId (Asc) + nextVerificationDue (Asc)
- `locations`: userId (Asc) + parentId (Asc)

### Phase 2: TypeScript Data Models

Core types defined in `types/index.ts`:
- `Location`: Folder structure with `fullPath` materialization
- `Item`: Items with verification frequency and due dates
- `ActivityLog`: Audit trail for all changes

### Phase 3: State Management (Zustand)

Real-time synchronization using `store/useStore.ts`:
- Automatic listener setup via `setupRealtimeListeners()`
- Instant UI updates on Firestore changes
- Clean teardown via `teardownRealtimeListeners()`

### Phase 4: Utility Functions

**Verification** (`utils/verification.ts`):
- Calculate next verification date by frequency
- Mark items as verified
- Query items due for verification

**Breadcrumbs** (`utils/breadcrumbs.ts`):
- Resolve fullPath arrays to readable text
- Navigate to breadcrumb levels

**Calendar** (`utils/calendar.ts`):
- Sync activity logs to calendar dates
- Group logs by date for diary view

## Project Structure

```
├── config/
│   └── firebaseConfig.ts      # Firebase initialization
├── types/
│   └── index.ts               # TypeScript interfaces
├── store/
│   └── useStore.ts            # Zustand store
├── utils/
│   ├── verification.ts        # Verification logic
│   ├── breadcrumbs.ts         # Breadcrumb navigation
│   ├── calendar.ts            # Calendar/diary syncing
│   └── index.ts               # Utility exports
├── components/                # (To be created) UI components
├── screens/                   # (To be created) App screens
├── App.tsx                    # (To be created) Root component
├── package.json               # Dependencies
└── tsconfig.json              # TypeScript config
```

## Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI
- Firebase project configured

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/klik8082/Remember-me-project.git
   cd Remember-me-project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables (`.env`):
   ```
   EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

4. Start the development server:
   ```bash
   npm start
   ```

## Implementation Roadmap

### Step 1: Infrastructure (Current)
- ✅ Expo + Firebase initialization
- ✅ TypeScript types
- ✅ Zustand store with onSnapshot listeners
- ⏳ Next: Components for Location Picker Modal

### Step 2: Location Picker Modal
- Build folder tree navigator for picking destination
- Support nested folder navigation
- Display item counts per folder

### Step 3: Navigation Setup
- Bottom Tab Navigation
- Stack Navigator for folder diving
- Screen routing for all 5 primary screens

### Step 4: Core Logic Implementation
- Quick Add functionality with writeBatch
- Verification screen and logic
- Calendar and Diary views
- Search with breadcrumb resolution

### Step 5: Cleanup & Polish
- Folder deletion with cascade safety
- Error handling and retry logic
- Performance optimization
- Testing

## Key Design Decisions

### Materialized Paths
Instead of recursive queries, `fullPath` stores an array of location IDs. This makes breadcrumbs and hierarchy traversal O(1) without additional queries.

### Zustand for State Management
Lighter than Redux, perfect for Firebase real-time sync with minimal boilerplate.

### Frequency-Based Verification
Items are scheduled for verification on a cadence (Low: 1 year, Medium: 6 months, High: 3 months). Firestore indexes make it fast to query items due today.

### Activity Audit Trail
Every change is logged with timestamp and type, enabling the Diary and Calendar sync without redundant queries.

## Firestore Security Rules

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /locations/{document=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
    }
    match /items/{document=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
    }
    match /activity_log/{document=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
    }
  }
}
```

## Contributing

Contributions are welcome! Please follow the existing code style and add tests for new features.

## License

MIT
