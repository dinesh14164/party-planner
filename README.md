# 🎉 Party Planner

A modern, full-stack party planning application that helps you plan amazing parties in under 5 minutes.

## ✨ Features

- **Authentication**: Secure email/password and Google OAuth sign-in via Supabase
- **Party Management**: Create, view, and manage all your parties
- **Guest Tracking**: Add guests, track RSVPs, and manage invitations
- **Task Checklist**: Create to-do lists with progress tracking
- **Budget Management**: Track expenses by category with automatic totals
- **Party Countdown**: Real-time countdown to your events
- **Beautiful UI**: Modern, celebratory design with glassmorphism and gradients

## 🚀 Tech Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v7
- **Data Fetching**: TanStack Query
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Build Tool**: Vite

## 📋 Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier works great!)

## 🛠️ Setup Instructions

### 1. Clone and Install

```bash
cd party-planner
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to the SQL Editor and run the migration script from `SUPABASE_SETUP.md`
3. Get your credentials from Project Settings → API

### 3. Configure Environment

1. Copy `.env.example` to `.env`
2. Add your Supabase credentials:

```env
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### 4. Run the Application

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📚 Documentation

- **[SUPABASE_SETUP.md](./SUPABASE_SETUP.md)**: Complete database schema and RLS policies
- See the SQL migration for detailed table structures

## 🎯 Usage

1. **Sign Up**: Create an account or sign in with Google
2. **Create a Party**: Click "New Party" and fill in the details
3. **Add Guests**: Invite people and track their RSVP status
4. **Create Tasks**: Build your to-do list and check off items
5. **Track Budget**: Add expenses by category
6. **Monitor Progress**: Watch the countdown and track your party planning progress!

## 🏗️ Project Structure

```
src/
├── components/
│   ├── ui/              # Reusable UI components
│   ├── auth/            # Authentication components
│   ├── party/           # Party-specific components
│   ├── guest/           # Guest management components
│   ├── task/            # Task checklist components
│   └── budget/          # Budget tracking components
├── contexts/            # React contexts (Auth)
├── lib/                 # Supabase client configuration
├── pages/               # Page components (Login, Dashboard, etc.)
├── types/               # TypeScript type definitions
├── utils/               # API utilities and helpers
└── App.tsx              # Main application component
```

## 🔒 Security

- Row Level Security (RLS) policies ensure users can only access their own data
- All database operations are secured through Supabase
- Authentication handled by Supabase Auth with industry-standard security

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm run build
```

Deploy the `dist` folder to Vercel or any static hosting service.

### Environment Variables

Make sure to set your environment variables in your deployment platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## 🤝 Contributing

This is an MVP project. Future enhancements could include:
- Email notifications
- Collaborative party planning
- Vendor marketplace
- Mobile app (React Native)

## 📄 License

MIT License - feel free to use this for your own projects!

## 🎊 Start Planning!

Ready to plan an amazing party? Run `npm run dev` and let's get started! 🎈
