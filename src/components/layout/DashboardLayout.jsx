import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FiBook, FiSearch, FiVideo, FiCpu, FiUsers, FiShare2,
  FiUpload, FiUser, FiSettings, FiLogOut, FiMenu, FiX,
  FiGrid, FiChevronRight, FiShield, FiZap, FiBookmark,
  FiDownload, FiBarChart2,
} from 'react-icons/fi';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'react-toastify';

const NAV_ITEMS = [
  { path: '/my-courses', icon: FiBook, label: 'My Courses' },
  { path: '/browse', icon: FiSearch, label: 'Browse' },
  { path: '/lectures', icon: FiVideo, label: 'Lectures' },
  { path: '/ai-chat', icon: FiCpu, label: 'AI Assistant' },
  { path: '/groups', icon: FiUsers, label: 'Study Groups' },
  { path: '/sharing', icon: FiShare2, label: 'Sharing' },
  { path: '/uploads', icon: FiUpload, label: 'My Uploads' },
  { path: '/streaks', icon: FiZap, label: 'Study Streaks' },
  { path: '/bookmarks', icon: FiBookmark, label: 'Bookmarks' },
  { path: '/downloads', icon: FiDownload, label: 'Downloads' },
];

const BOTTOM_ITEMS = [
  { path: '/profile', icon: FiUser, label: 'Profile' },
  { path: '/settings', icon: FiSettings, label: 'Settings' },
];

export default function DashboardLayout({ children }) {
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out');
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  const NavLink = ({ item }) => (
    <Link
      to={item.path}
      onClick={() => setSidebarOpen(false)}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
        isActive(item.path)
          ? 'bg-primary text-white shadow-md'
          : 'text-gray-600 hover:bg-gray-100 hover:text-primary'
      }`}
    >
      <item.icon size={18} />
      <span>{item.label}</span>
      {isActive(item.path) && <FiChevronRight size={14} className="ml-auto" />}
    </Link>
  );

  const Sidebar = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-gray-100">
        <Link to="/my-courses" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">V</span>
          </div>
          <span className="text-xl font-bold text-primary">Vectra</span>
        </Link>
      </div>

      {/* User badge */}
      <div className="px-4 py-3 mx-4 mt-4 bg-gray-50 rounded-xl">
        <p className="text-xs text-gray-500 truncate">{user?.email}</p>
        <p className="text-sm font-semibold text-gray-800 truncate">{user?.fullName || 'Student'}</p>
        {user?.universityId && (
          <span className="inline-block mt-1 text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full font-medium uppercase">
            {user.universityId}
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => <NavLink key={item.path} item={item} />)}

        {isAdmin && (
          <>
            <div className="pt-4 pb-1 px-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Admin</p>
            </div>
            <NavLink item={{ path: '/admin', icon: FiGrid, label: 'Dashboard' }} />
            <NavLink item={{ path: '/admin/users', icon: FiUsers, label: 'Users' }} />
            <NavLink item={{ path: '/admin/questions', icon: FiShield, label: 'Questions' }} />
            <NavLink item={{ path: '/admin/uploads', icon: FiUpload, label: 'Uploads' }} />
            <NavLink item={{ path: '/admin/analytics', icon: FiBarChart2, label: 'Analytics' }} />
          </>
        )}
      </nav>

      {/* Bottom */}
      <div className="px-4 py-4 border-t border-gray-100 space-y-1">
        {BOTTOM_ITEMS.map((item) => <NavLink key={item.path} item={item} />)}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-left text-sm font-medium text-red-500 hover:bg-red-50 transition-all"
        >
          <FiLogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-neutral-light overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-gray-100 flex-shrink-0">
        <Sidebar />
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <aside className="relative flex flex-col w-64 bg-white z-50 h-full shadow-2xl">
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-700"
            >
              <FiX size={20} />
            </button>
            <Sidebar />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile topbar */}
        <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100">
          <button onClick={() => setSidebarOpen(true)} className="p-2 text-gray-600 hover:text-primary">
            <FiMenu size={22} />
          </button>
          <span className="text-lg font-bold text-primary">Vectra</span>
          <Link to="/profile" className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
            {(user?.fullName || user?.email || 'U')[0].toUpperCase()}
          </Link>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
