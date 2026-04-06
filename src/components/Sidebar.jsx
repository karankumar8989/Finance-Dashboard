import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, ArrowLeftRight, Lightbulb, Settings,
  TrendingUp, ChevronLeft, ChevronRight, Zap,
} from 'lucide-react';
import useStore from '../store/useStore';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
  { id: 'analytics', label: 'Analytics', icon: TrendingUp },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const { activePage, setActivePage, sidebarOpen, toggleSidebar } = useStore();

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="fixed inset-0 bg-black/60 z-20 lg:hidden"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={toggleSidebar}
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 72 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="fixed top-0 left-0 h-full z-30 flex flex-col 
                   bg-surface-900/95 backdrop-blur-xl border-r border-surface-800/60
                   overflow-hidden"
      >
        {/* Logo */}
        <div className="flex items-center h-16 px-4 border-b border-surface-800/60 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 
                            flex items-center justify-center shrink-0 shadow-glow-primary">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <AnimatePresence>
              {sidebarOpen && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <span className="text-lg font-bold gradient-text whitespace-nowrap">FinFlow</span>
                  <p className="text-xs text-surface-500 whitespace-nowrap -mt-0.5">Finance Dashboard</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto overflow-x-hidden">
          {navItems.map(({ id, label, icon: Icon }) => (
            <motion.button
              key={id}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActivePage(id)}
              className={`nav-item w-full ${activePage === id ? 'active' : ''}`}
              title={!sidebarOpen ? label : undefined}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <AnimatePresence>
                {sidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="text-sm font-medium whitespace-nowrap"
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          ))}
        </nav>

        {/* Collapse toggle */}
        <div className="p-2 border-t border-surface-800/60">
          <button
            onClick={toggleSidebar}
            className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl
                       text-surface-500 hover:text-white hover:bg-surface-800/60 transition-all duration-200"
          >
            {sidebarOpen
              ? <><ChevronLeft className="w-4 h-4" /><span className="text-xs">Collapse</span></>
              : <ChevronRight className="w-4 h-4" />
            }
          </button>
        </div>
      </motion.aside>
    </>
  );
}
