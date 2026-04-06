import { motion, AnimatePresence } from 'framer-motion';
import useStore from './store/useStore';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Insights from './pages/Insights';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.18 } },
};

const pages = {
  dashboard: <Dashboard />,
  transactions: <Transactions />,
  insights: <Insights />,
  analytics: <Analytics />,
  settings: <Settings />,
};

export default function App() {
  const { activePage, sidebarOpen } = useStore();

  return (
    <div className="min-h-screen bg-surface-950 flex">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary-600 rounded-full blur-[120px] opacity-10" />
        <div className="absolute top-1/2 -right-40 w-80 h-80 bg-accent-500 rounded-full blur-[120px] opacity-8" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-primary-800 rounded-full blur-[100px] opacity-10" />
      </div>

      <Sidebar />

      {/* Main content */}
      <motion.div
        animate={{ marginLeft: sidebarOpen ? 280 : 72 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="flex-1 flex flex-col min-h-screen relative z-10"
      >
        <Header />

        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {pages[activePage] || <Dashboard />}
            </motion.div>
          </AnimatePresence>
        </main>
      </motion.div>
    </div>
  );
}
