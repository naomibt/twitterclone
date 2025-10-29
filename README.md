# Twitter Clone

A Twitter clone built with Next.js, TypeScript, and Tailwind CSS.

## Features

- ✅ Mock user login/signup screens
- ✅ Home feed displaying tweets from other users
- ✅ Ability to post new tweets
- ✅ Like and retweet functionality
- ✅ Commenting on tweets
- ✅ User profile page displaying user's tweets and information
- ✅ Responsive design for mobile and desktop views
- ✅ Mock data from JSON file
- ✅ Deployed on Vercel

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **Avatars**: DiceBear Avatars API
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd twitter-clone
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

This application is configured for deployment on Vercel:

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Vercel will automatically detect Next.js and deploy

### Live Demo

The application is deployed and available at: [https://twitter-clone-demo.vercel.app](https://twitter-clone-demo.vercel.app)

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── profile/           # User profile page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Sidebar.tsx        # Navigation sidebar
│   ├── Header.tsx         # Top header
│   ├── TweetComposer.tsx  # Tweet composition
│   ├── TweetFeed.tsx      # Tweet feed display
│   ├── TweetCard.tsx      # Individual tweet card
│   ├── CommentCard.tsx    # Individual comment
│   └── ProfileHeader.tsx  # Profile header
├── lib/                   # Utility functions
│   └── mockData.ts        # Mock data handlers
├── types/                 # TypeScript types
│   └── index.ts           # Type definitions
└── public/                # Static assets
    └── mock-data.json     # Mock data
```

## Features Overview

### Authentication
- Mock login and signup forms
- Simple localStorage-based session management

### Feed
- Timeline of tweets from all users
- Real-time-like updates (refreshes on actions)

### Tweet Actions
- Post new tweets with character limit
- Like tweets
- Retweet tweets
- Comment on tweets

### User Profiles
- User information display
- User's tweet history
- Follower/following counts

### Responsive Design
- Mobile-first approach
- Collapsible sidebar on mobile
- Optimized layouts for all screen sizes

## Mock Data

The application uses mock data stored in `public/mock-data.json` with sample users and tweets. In a real application, this would be replaced with API calls.

## Styling

The application uses Tailwind CSS with:
- Dark mode support
- Custom color schemes
- Responsive utilities
- Hover and focus states
- Smooth transitions

## Future Enhancements

- Real user authentication
- Real-time updates with WebSockets
- Image uploads
- Direct messaging
- Search functionality
- Notifications
- Advanced filtering and sorting
