# 📋 TaskFlow - Premium Task Management App

<div align="center">

![TaskFlow Logo](./public/navbar-icon.png)

**A beautiful, modern task management application to boost your productivity**

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.19-purple.svg)](https://vitejs.dev/)

[Demo](#) • [Features](#-features) • [Installation](#-installation) • [Usage](#-usage)

</div>

---

## ✨ Features

### 🎯 Core Functionality
- **Task Management** - Create, edit, delete, and organize tasks effortlessly
- **Priority Levels** - Categorize tasks by Low, Medium, High, or Urgent priority
- **Status Tracking** - Track tasks through Todo, In Progress, and Completed stages
- **Real-time Search** - Instantly find tasks with debounced search functionality
- **Smart Filtering** - Filter tasks by status, priority, or both

### 🎨 User Experience
- **Dark/Light Mode** - Beautiful theme toggle with smooth transitions
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Framer Motion Animations** - Smooth, professional animations throughout
- **Task Statistics** - Visual insights into your productivity with charts
- **Empty States** - Helpful guidance when no tasks match your criteria

### ⌨️ Productivity Features
- **Keyboard Shortcuts** - Quick actions without leaving your keyboard
- **Local Storage** - Persistent data storage in your browser
- **Toast Notifications** - Instant feedback for all actions
- **Debounced Search** - Optimized search performance

---

## 🛠️ Tech Stack

### Frontend Framework
- **React 18.3.1** - Modern UI library with hooks
- **TypeScript 5.8.3** - Type-safe JavaScript
- **Vite 5.4.19** - Lightning-fast build tool

### UI & Styling
- **shadcn/ui** - High-quality component library
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library
- **Framer Motion** - Production-ready animations

### State Management & Data
- **React Query (TanStack Query)** - Powerful data synchronization
- **React Hook Form** - Performant form validation
- **Zod** - TypeScript-first schema validation

### Additional Libraries
- **date-fns** - Modern date utility library
- **Recharts** - Composable charting library
- **Sonner** - Beautiful toast notifications
- **next-themes** - Perfect dark mode support

---

## 🚀 Installation

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/shadab80k/SCT_WD_4.git
   cd SCT_WD_4
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:8080`

---

## 📖 Usage

### Creating a Task
1. Click the **"+ New Task"** button
2. Fill in the task details:
   - **Title** (required)
   - **Description** (optional)
   - **Priority** (Low, Medium, High, Urgent)
   - **Due Date** (optional)
3. Click **"Add Task"** to save

### Managing Tasks
- **Edit**: Click the edit icon on any task card
- **Delete**: Click the delete icon to remove a task
- **Complete**: Click the checkbox to mark as complete
- **Change Status**: Use the status dropdown on each card

### Filtering & Search
- Use the **search bar** to find tasks by title or description
- Filter by **status** using the status dropdown
- Filter by **priority** using the priority dropdown
- Combine filters for precise results

### Keyboard Shortcuts
- `Ctrl/Cmd + K` - Focus search bar
- `Ctrl/Cmd + N` - Create new task
- `Ctrl/Cmd + /` - Toggle theme

---

## 🏗️ Project Structure

```
TaskFlow/
├── public/                  # Static assets
│   ├── favicon.png         # Browser favicon
│   └── navbar-icon.png     # Navbar logo
├── src/
│   ├── components/         # React components
│   │   ├── ui/            # shadcn/ui components
│   │   ├── Header.tsx     # App header with theme toggle
│   │   ├── TaskCard.tsx   # Individual task card
│   │   ├── TaskForm.tsx   # Task creation/edit form
│   │   └── ...
│   ├── hooks/             # Custom React hooks
│   │   ├── useTasks.ts   # Task management logic
│   │   ├── useTheme.ts   # Theme management
│   │   └── ...
│   ├── pages/             # Page components
│   │   ├── Index.tsx      # Main dashboard
│   │   └── NotFound.tsx   # 404 page
│   ├── types/             # TypeScript type definitions
│   ├── lib/               # Utility functions
│   ├── App.tsx            # Root component
│   └── main.tsx           # Entry point
├── index.html             # HTML template
├── package.json           # Dependencies
└── vite.config.ts         # Vite configuration
```

---

## 🎯 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 🌟 Screenshots

### Light Mode
*Clean, modern interface with excellent readability*

### Dark Mode
*Beautiful dark theme with vibrant accents*

### Task Management
*Intuitive task cards with all essential information*

---

## 🤝 Contributing

Contributions are always welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open a Pull Request**

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Shadab**
- GitHub: [@shadab80k](https://github.com/shadab80k)

---

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the amazing component library
- [Radix UI](https://www.radix-ui.com/) for accessible primitives
- [Lucide](https://lucide.dev/) for beautiful icons
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling

---

<div align="center">

**⭐ Star this repository if you found it helpful!**

Made with ❤️ by Shadab

</div>
