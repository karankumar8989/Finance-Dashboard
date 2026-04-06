# FinFlow–Modern Finance Dashboard

FinFlow is a modern and visually polished personal finance dashboard built using React and Tailwind CSS. It helps users track their financial activity, analyze spending patterns, and gain meaningful insights through interactive visualizations and a clean user interface.

---

##  Features

* ** Interactive Visualizations**

  * Dynamic charts using Recharts
  * Balance trends over time (line chart)
  * Category-wise spending breakdown (pie chart)

* ** Role-Based UI Simulation**

  * **Admin**: Can add, edit, and delete transactions
  * **Viewer**: Read-only access to dashboard and data
  * UI dynamically updates based on selected role

* ** Smart Insights**

  * Highest spending category
  * Monthly spending comparison
  * Savings rate calculation
  * Spending trend observations based on transaction data

* ** Transaction Management**

  * Search transactions by keyword
  * Filter by type and category
  * Sort by date and amount
  * Export data as CSV

* ** Dark Mode**

  * Toggle between light and dark themes
  * Clean glassmorphism-inspired UI

* ** Fully Responsive**

  * Optimized for mobile, tablet, and desktop

* ** Performance**

  * Built using Vite for fast development and optimized builds

---

##  Tech Stack

* **Frontend**: React 18
* **Styling**: Tailwind CSS
* **State Management**: Zustand (with LocalStorage persistence)
* **Charts**: Recharts
* **Animations**: Framer Motion
* **Icons**: Lucide React
* **Build Tool**: Vite

---

##  Approach

* Designed reusable and modular components for scalability
* Used Zustand for simple and efficient global state management
* Implemented role-based UI by conditionally rendering actions
* Managed transaction data with LocalStorage for persistence
* Focused on clean UI/UX and responsive design principles

---

##  Challenges Faced

* Managing global state efficiently across components
* Designing responsive and readable charts
* Implementing role-based UI behavior without backend support
* Maintaining UI consistency across different screen sizes

---

##  Getting Started

### Prerequisites

* Node.js (v16 or higher)
* npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/finance-dashboard.git
cd finance-dashboard
```

2. Install dependencies:

```bash
npm install
```

3. Start development server:

```bash
npm run dev
```

4. Open in browser:

```
http://localhost:5173
```

---

##  Project Structure

```
src/
├── components/     # Reusable UI components
├── data/           # Mock data and helpers
├── pages/          # Main dashboard page
├── store/          # Zustand state management
├── App.jsx         # Main layout
└── index.css       # Tailwind styles
```

---

##  Role-Based System

The application simulates a role-based interface:

* **Admin**

  * Can add, edit, and delete transactions
  * Full interaction access

* **Viewer**

  * Can only view data
  * No modification permissions

Role can be switched using the dropdown in the UI for demonstration.

---

##  License

This project is created for educational and evaluation purposes.

---

##  Author

Built with ❤️ by Karan Kumar
