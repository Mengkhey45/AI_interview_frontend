import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  BarChart3,
  Briefcase,
  Users,
  Video,
  FileText,
  BarChart2,
  Settings,
  Shield,
  HelpCircle,
  LogOut,
} from 'lucide-react';
import { cn } from '../../utils';
import { useAuthStore } from '../../stores/authStore';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const navItems = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: BarChart3,
    section: 'main',
  },
  {
    label: 'Jobs',
    path: '/jobs',
    icon: Briefcase,
    section: 'recruitment',
  },
  {
    label: 'Candidates',
    path: '/candidates',
    icon: Users,
    section: 'recruitment',
  },
  {
    label: 'Interviews',
    path: '/interviews',
    icon: Video,
    section: 'recruitment',
  },
  {
    label: 'Evaluations',
    path: '/evaluations',
    icon: FileText,
    section: 'recruitment',
  },
  {
    label: 'Analytics',
    path: '/analytics',
    icon: BarChart2,
    section: 'insights',
  },
  {
    label: 'Team',
    path: '/team',
    icon: Users,
    section: 'organization',
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: Settings,
    section: 'organization',
  },
  {
    label: 'Admin',
    path: '/admin',
    icon: Shield,
    section: 'admin',
  },
  {
    label: 'Help Center',
    path: '/help',
    icon: HelpCircle,
    section: 'support',
  },
];

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const { logout } = useAuthStore();
  const location = useLocation();

  const navSections = {
    main: navItems.filter((item) => item.section === 'main'),
    recruitment: navItems.filter((item) => item.section === 'recruitment'),
    insights: navItems.filter((item) => item.section === 'insights'),
    organization: navItems.filter((item) => item.section === 'organization'),
    admin: navItems.filter((item) => item.section === 'admin'),
    support: navItems.filter((item) => item.section === 'support'),
  };

  const NavSection = ({
    title,
    items,
  }: {
    title: string;
    items: typeof navItems;
  }) => (
    <div className="mb-6">
      <h3 className="px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
        {title}
      </h3>
      <nav className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={cn(
                'mx-2 px-3 py-2 rounded-lg flex items-center gap-3 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200'
                  : 'text-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800',
              )}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span>{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 h-full bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 z-30 transition-all duration-300',
          isOpen ? 'w-64' : 'w-20',
          'lg:relative lg:z-0',
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between h-16 border-b border-gray-200 dark:border-gray-700 px-4">
          {isOpen && (
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              Interview<span className="text-blue-600">AI</span>
            </h1>
          )}
          <button
            onClick={onToggle}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg lg:hidden"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-2">
          <NavSection title="Main" items={navSections.main} />
          <NavSection title="Recruitment" items={navSections.recruitment} />
          <NavSection title="Insights" items={navSections.insights} />
          <NavSection title="Organization" items={navSections.organization} />
          <NavSection title="Admin" items={navSections.admin} />
          <NavSection title="Support" items={navSections.support} />
        </nav>

        {/* Logout Button */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-4">
          <button
            onClick={() => {
              logout();
              window.location.href = '/login';
            }}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
              'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20',
            )}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {isOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
