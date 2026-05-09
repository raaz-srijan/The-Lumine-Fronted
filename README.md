# The Lumine - Frontend 🎨

The frontend of **The Lumine** is a modern, responsive Single Page Application (SPA) built with React and Vite. It features a premium administrative interface powered by Shadcn UI and Tailwind CSS.

## ✨ Features

- **Shadcn UI Components**: Highly accessible, customizable, and visually consistent interface.
- **Redux State Management**: Centralized store for user authentication, roles, and global UI state.
- **Axios Interceptors**: Automated token rotation and background retry logic for seamless sessions.
- **Responsive Layouts**: Fully optimized for Desktop, Tablet, and Mobile administrative workflows.
- **Dynamic Forms**: Robust validation (e.g., 10-digit phone enforcement) and real-time state updates.
- **Framer Motion**: Subtle micro-animations and transitions for a premium "app-like" feel.

## 🛠️ Tech Stack

- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS
- **Components**: Shadcn UI, Lucide Icons
- **State**: Redux Toolkit
- **Auth**: JWT (with auto-refresh interceptors)
- **Notifications**: Sonner (Toast system)

## 📦 Getting Started

1. **Navigate to directory**:
   ```bash
   cd frontend
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Environment Config**:
   Create a `.env` file based on `.env.example`:
   ```env
   VITE_API_URL=http://localhost:5000/api/v1
   ```
4. **Run Development Server**:
   ```bash
   npm run dev
   ```

## 🏗️ Folder Structure

- `src/components`: Shared UI components (Common & Shadcn).
- `src/pages`: Main dashboard and module pages.
- `src/redux`: Slices and Store configuration.
- `src/lib`: Axios instance and utility functions.
- `src/hooks`: Custom React hooks for data fetching and logic.
