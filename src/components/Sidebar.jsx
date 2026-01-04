import React from 'react';
import { NavLink } from 'react-router-dom';
import { Users, DollarSign, Gift, BarChart3, LogOut, Menu, X, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import './Sidebar.css';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { logout, user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const menuItems = [
    { path: '/people', icon: Users, label: 'قائمة الأسر' },
    { path: '/expenses', icon: DollarSign, label: 'المصروفات' },
    { path: '/donations', icon: Gift, label: 'التبرعات' },
    { path: '/statistics', icon: BarChart3, label: 'الإحصائيات' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={toggleSidebar}></div>
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        {/* Header */}
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="logo-icon">
              <Users size={32} />
            </div>
            <h1 className="logo-text">إدارة الأسر</h1>
          </div>
          <button className="sidebar-toggle mobile-only" onClick={toggleSidebar}>
            <X size={24} />
          </button>
        </div>

        {/* User Info */}
        <div className="sidebar-user">
          <div className="user-avatar">
            {user?.name?.charAt(0) || 'م'}
          </div>
          <div className="user-info">
            <p className="user-name">{user?.name || 'المستخدم'}</p>
            <p className="user-role">مدير النظام</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'nav-item-active' : ''}`
              }
              onClick={toggleSidebar}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">
          <button className="theme-toggle-btn" onClick={toggleTheme} title={theme === 'dark' ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الداكن'}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            <span>{theme === 'dark' ? 'وضع فاتح' : 'وضع داكن'}</span>
          </button>
          <button className="logout-btn" onClick={logout}>
            <LogOut size={20} />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* Mobile Toggle Button */}
      {!isOpen && (
        <button className="mobile-toggle mobile-only" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
      )}
    </>
  );
};

export default Sidebar;
