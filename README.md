````md
# 🚀 Motion Todo

A modern, production-inspired Todo application built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Zustand**, **React Hook Form**, **Zod**, and **Framer Motion**.

This project is intentionally designed using scalable frontend architecture and best practices rather than being a simple CRUD demo. It serves as a portfolio project showcasing modern React development, state management, animations, form validation, reusable UI components, and feature-based architecture.

---

# ✨ Features

## Todo Management

- ✅ Create Todo
- ✏️ Edit Todo
- 🗑 Delete Todo
- ✔ Toggle Complete
- 🧹 Clear Completed Todos

---

## Search & Filtering

- 🔍 Search Todos
- 📂 Filter Todos
    - All
    - Active
    - Completed

---

## Sorting

- Newest First
- Oldest First
- Alphabetically
- Completed First

---

## Theme

- ☀ Light Mode
- 🌙 Dark Mode
- Persistent Theme

---

## Animations

Built using **Framer Motion**

- Page animation
- Todo enter animation
- Todo exit animation
- Layout animations
- Hover animation
- Tap animation
- Inline edit transition

---

## Validation

Built using **React Hook Form + Zod**

- Required validation
- Minimum length
- Maximum length
- Error messages
- Form state management

---

## State Management

Using **Zustand**

Features include

- Persistent Todos
- Persistent Theme
- Search State
- Filter State
- Sort State

---

# 🏗 Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | UI Library |
| TypeScript | Type Safety |
| Vite | Build Tool |
| Tailwind CSS v4 | Styling |
| Zustand | State Management |
| React Hook Form | Forms |
| Zod | Validation |
| Framer Motion | Animations |
| Lucide React | Icons |
| clsx | Conditional Classes |
| tailwind-merge | Merge Tailwind Classes |
| nanoid | Unique IDs |
| dayjs *(optional)* | Date Utilities |

---

# 📁 Project Structure

```text
src
│
├── app
│   ├── App.tsx
│   ├── providers
│   └── router
│
├── assets
│
├── components
│   ├── common
│   ├── layout
│   └── ui
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── IconButton.tsx
│       └── Input.tsx
│
├── constants
│   └── theme.ts
│
├── features
│   └── todo
│       ├── components
│       │   ├── TodoForm.tsx
│       │   ├── TodoItem.tsx
│       │   ├── TodoList.tsx
│       │   ├── TodoStats.tsx
│       │   ├── TodoToolbar.tsx
│       │   └── TodoEditForm.tsx
│       │
│       ├── constants
│       │   ├── filter.ts
│       │   └── sort.ts
│       │
│       ├── hooks
│       │   └── useFilteredTodos.ts
│       │
│       ├── pages
│       │   └── TodoPage.tsx
│       │
│       ├── schemas
│       │   └── todo.schema.ts
│       │
│       ├── services
│       │   └── todo.service.ts
│       │
│       ├── store
│       │   └── todo.store.ts
│       │
│       └── types
│           └── todo.types.ts
│
├── hooks
│   └── useTheme.ts
│
├── lib
│   ├── date.ts
│   └── utils.ts
│
├── store
│   └── themeStore.ts
│
├── styles
│   └── index.css
│
└── main.tsx
```

---

# 🏛 Architecture

The application follows a **feature-based architecture**.

```text
Feature
│
├── Components
├── Hooks
├── Store
├── Types
├── Services
├── Constants
├── Schemas
└── Pages
```

Benefits

- Better scalability
- Easier maintenance
- Clear separation of concerns
- Improved code organization
- Feature isolation

---

# 🎯 State Management

## Todo Store

Responsible for

- Todos
- CRUD Operations
- Search
- Filter
- Sort

Built with

- Zustand
- Persist Middleware

---

## Theme Store

Responsible for

- Light Theme
- Dark Theme
- Theme Persistence

---

# 📦 Data Model

```ts
interface Todo {
    id: string;

    title: string;

    completed: boolean;

    createdAt: string;

    updatedAt: string;

    completedAt: string | null;
}
```

---

# 🔄 Todo Lifecycle

```text
Create Todo

↓

Validate

↓

Generate ID

↓

Store in Zustand

↓

Persist

↓

Render

↓

Search

↓

Filter

↓

Sort

↓

Display
```

---

# 🎨 UI Principles

The application uses reusable UI components.

- Button
- IconButton
- Card
- Input

This avoids duplicated Tailwind classes and improves consistency.

---

# 🛠 Validation

Validation is handled using Zod.

Example rules

- Required
- Trim whitespace
- Minimum characters
- Maximum characters

---

# ⚡ Performance

The project includes

- Zustand selectors
- useMemo
- Feature isolation
- Reusable UI
- Persistent storage
- Layout animations

---

# 💾 Persistence

Using Zustand Persist

Persisted

- Todos
- Theme

Non-Persisted

- Search
- Filter
- Sort

---

# 🚀 Getting Started

## Clone

```bash
git clone https://github.com/yourusername/motion-todo.git
```

---

## Install

```bash
npm install
```

---

## Start

```bash
npm run dev
```

---

## Build

```bash
npm run build
```

---

# 🧩 Future Improvements

## MVP 2

- User Authentication
- JWT
- Refresh Token
- Protected Routes

---

## Backend

- Node.js
- Express
- PostgreSQL
- Prisma ORM

---

## Cloud

- Docker
- CI/CD
- GitHub Actions
- Deployment

---

## AI Features

- AI Task Prioritization
- AI Task Suggestions
- Smart Categorization
- Natural Language Todo Creation

---

## Productivity

- Categories
- Labels
- Due Dates
- Calendar View
- Recurring Tasks
- Drag & Drop
- Notes
- Attachments
- Notifications

---

## Testing

- Vitest
- React Testing Library
- Playwright

---

# 📚 Learning Goals

This project demonstrates

- Modern React
- TypeScript
- Feature-based architecture
- Zustand
- React Hook Form
- Zod
- Framer Motion
- Tailwind CSS
- Scalable project structure
- Component composition
- UI abstraction
- Clean code
- Reusable components
- State management
- Form validation
- Animation principles

---

# 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

Feel free to open an issue or submit a pull request.

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**Harsh Jangir**

Frontend Developer

Built with ❤️ using React, TypeScript, Zustand, Framer Motion, and Tailwind CSS.
````
