# Todo App

A modern, feature-rich todo application built with Angular 20. This app helps you stay organized and manage your tasks efficiently with a clean and intuitive user interface.

## Features

✨ **Core Functionality**
- ➕ Add new tasks
- ✅ Mark tasks as complete/incomplete
- 🗑️ Delete individual tasks
- 🧹 Clear all completed tasks at once

📊 **Filtering & Organization**
- View all tasks
- Filter by active (incomplete) tasks
- Filter by completed tasks
- Active task counter

💾 **Persistence**
- Automatic save to browser's localStorage
- Tasks persist across browser sessions
- No data loss on page refresh

🎨 **User Experience**
- Clean, modern UI design
- Empty state messages for better UX
- Responsive design
- Accessible with ARIA labels

## Tech Stack

- **Angular 20** - Modern Angular framework
- **TypeScript** - Type-safe development
- **Angular Signals** - Reactive state management
- **LocalStorage API** - Client-side data persistence
- **CSS** - Custom styling

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Biruk-Dereje/Todo-list.git
cd Todo-list
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
ng serve
```

4. Open your browser and navigate to `http://localhost:4200/`

The application will automatically reload whenever you modify any of the source files.

## Building for Production

To build the project for production, run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. The production build optimizes your application for performance and speed.

## Project Structure

```
src/
├── app/
│   ├── app.ts          # Main component with todo logic
│   ├── app.html        # Template
│   ├── app.css         # Styles
│   └── app.config.ts   # App configuration
└── index.html          # Entry point
```

## Development

### Code Generation

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics, run:

```bash
ng generate --help
```

### Testing

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner:

```bash
ng test
```

## License

This project is open source and available under the MIT License.

## Author

**Biruk Dereje**
- GitHub: [@Biruk-Dereje](https://github.com/Biruk-Dereje)

---

Made with ❤️ using Angular
