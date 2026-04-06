import { motion } from 'framer-motion';
import { Menu, Sun, Moon, Bell, ChevronDown } from 'lucide-react';
import useStore from '../store/useStore';

const roleColors = {
  admin: 'bg-primary-500/20 text-primary-300 border-primary-500/40',
  viewer: 'bg-accent-500/20 text-accent-300 border-accent-500/40',
};

export default function Header() {
  const { toggleSidebar, darkMode, toggleDarkMode, role, setRole, activePage } = useStore();

  const pageTitle = {
    dashboard: 'Dashboard',
    transactions: 'Transactions',
    insights: 'Smart Insights',
    analytics: 'Analytics',
    settings: 'Settings',
  }[activePage] || 'Dashboard';

  return (
    <header className="h-16 flex items-center justify-between px-6
                       border-b border-surface-800/60 bg-surface-950/80 backdrop-blur-xl
                       sticky top-0 z-10">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-xl text-surface-400 hover:text-white hover:bg-surface-800/60 transition-all"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-base font-semibold text-white">{pageTitle}</h1>
          <p className="text-xs text-surface-500">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Dark mode toggle */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleDarkMode}
          className="p-2 rounded-xl text-surface-400 hover:text-yellow-400 hover:bg-surface-800/60 transition-all"
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </motion.button>

        {/* Notification bell */}
        <button className="relative p-2 rounded-xl text-surface-400 hover:text-white hover:bg-surface-800/60 transition-all">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
        </button>

        {/* Role switcher */}
        <div className="relative group">
          <button className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold uppercase tracking-wide transition-all ${roleColors[role]}`}>
            <span className="w-2 h-2 rounded-full bg-current opacity-70" />
            {role}
            <ChevronDown className="w-3 h-3 opacity-60" />
          </button>
          {/* Dropdown */}
          <div className="absolute right-0 top-full mt-2 w-36 glass-card shadow-glass py-1.5 
                          opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                          transition-all duration-200 z-50">
            {['admin', 'viewer'].map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`w-full text-left px-4 py-2 text-sm capitalize transition-colors
                            ${role === r
                    ? 'text-primary-400 bg-primary-500/10'
                    : 'text-surface-300 hover:text-white hover:bg-surface-800/60'
                  }`}
              >
                {r === 'admin' ? '👑 Admin' : '👤 Viewer'}
              </button>
            ))}
          </div>
        </div>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 
                        flex items-center justify-center text-white text-sm font-bold
                        ring-2 ring-surface-700 hover:ring-primary-500/60 transition-all cursor-pointer">
          FF
        </div>
      </div>
    </header>
  );
}
