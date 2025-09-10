import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
  Menu,
  X,
  Home,
  HeadphonesIcon,
  LogIn,
  LayoutDashboard,
  LogOut,
  User,
  Settings,
  Bell,
  Shield
} from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const isActive = (path) => location.pathname === path;

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setShowProfileMenu(false);
  }, [location]);

  const navItems = [
    {
      name: 'Home',
      path: '/',
      icon: <Home className="w-4 h-4" />
    },
    {
      name: 'Get Support',
      path: '/request',
      icon: <HeadphonesIcon className="w-4 h-4" />
    }
  ];

  const handleLogout = () => {
    logout();
    setShowProfileMenu(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl border-b border-secondary-200 shadow-lg'
            : 'bg-white/80 backdrop-blur-sm border-b border-white/20'
        }`}
      >
        <div className="container-max">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group z-50">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="logo-icon group-hover:shadow-glow transition-all duration-300"
              >
                A
              </motion.div>
              <span className="logo-text">Ayudai</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link group flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                    isActive(item.path)
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-secondary-600 hover:text-primary-600 hover:bg-secondary-50'
                  }`}
                >
                  <span className="group-hover:scale-110 transition-transform">
                    {item.icon}
                  </span>
                  <span className="font-medium">{item.name}</span>
                  {isActive(item.path) && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary-600 rounded-full"
                    />
                  )}
                </Link>
              ))}

              {user ? (
                <div className="flex items-center space-x-6">
                  <Link
                    to="/dashboard"
                    className={`nav-link group flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                      isActive('/dashboard')
                        ? 'text-primary-600 bg-primary-50'
                        : 'text-secondary-600 hover:text-primary-600 hover:bg-secondary-50'
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span className="font-medium">Dashboard</span>
                  </Link>

                  {/* Profile Menu */}
                  <div className="relative">
                    <button
                      onClick={() => setShowProfileMenu(!showProfileMenu)}
                      className="flex items-center space-x-3 p-2 rounded-xl hover:bg-secondary-50 transition-all duration-200 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-semibold text-sm shadow-lg group-hover:shadow-glow transition-all duration-300">
                        {user.name?.charAt(0)?.toUpperCase()}
                      </div>
                      <div className="hidden xl:block text-left">
                        <div className="text-sm font-semibold text-secondary-900">{user.name}</div>
                        <div className="text-xs text-secondary-500 flex items-center">
                          <Shield className="w-3 h-3 mr-1" />
                          Support Agent
                        </div>
                      </div>
                    </button>

                    {/* Profile Dropdown */}
                    <AnimatePresence>
                      {showProfileMenu && (
                        <>
                          {/* Backdrop */}
                          <div
                            className="fixed inset-0 z-30"
                            onClick={() => setShowProfileMenu(false)}
                          />
                          
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: -10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: -10 }}
                            transition={{ duration: 0.15 }}
                            className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-secondary-200 py-2 z-40"
                          >
                            {/* Profile Header */}
                            <div className="px-4 py-3 border-b border-secondary-100">
                              <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-semibold shadow-lg">
                                  {user.name?.charAt(0)?.toUpperCase()}
                                </div>
                                <div>
                                  <div className="font-semibold text-secondary-900">{user.name}</div>
                                  <div className="text-sm text-secondary-500">{user.email}</div>
                                  <div className="text-xs text-secondary-400 flex items-center mt-1">
                                    <Shield className="w-3 h-3 mr-1" />
                                    Support Agent
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Menu Items */}
                            <div className="py-2">
                              <Link
                                to="/profile"
                                className="flex items-center space-x-3 px-4 py-2 hover:bg-secondary-50 transition-colors"
                              >
                                <User className="w-4 h-4 text-secondary-500" />
                                <span className="text-sm font-medium text-secondary-700">Profile Settings</span>
                              </Link>
                              
                              <Link
                                to="/notifications"
                                className="flex items-center space-x-3 px-4 py-2 hover:bg-secondary-50 transition-colors"
                              >
                                <Bell className="w-4 h-4 text-secondary-500" />
                                <span className="text-sm font-medium text-secondary-700">Notifications</span>
                                <div className="ml-auto w-2 h-2 bg-primary-500 rounded-full"></div>
                              </Link>
                              
                              <Link
                                to="/settings"
                                className="flex items-center space-x-3 px-4 py-2 hover:bg-secondary-50 transition-colors"
                              >
                                <Settings className="w-4 h-4 text-secondary-500" />
                                <span className="text-sm font-medium text-secondary-700">Account Settings</span>
                              </Link>
                            </div>

                            {/* Logout */}
                            <div className="border-t border-secondary-100 pt-2">
                              <button
                                onClick={handleLogout}
                                className="flex items-center space-x-3 px-4 py-2 w-full hover:bg-red-50 transition-colors text-left"
                              >
                                <LogOut className="w-4 h-4 text-red-500" />
                                <span className="text-sm font-medium text-red-600">Sign Out</span>
                              </button>
                            </div>
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              ) : (
                <Link to="/login" className="btn btn-primary group">
                  <LogIn className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  Agent Login
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden relative z-50 p-2 rounded-xl hover:bg-secondary-50 transition-colors"
            >
              <AnimatePresence mode="wait">
                {isMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 h-full w-80 max-w-sm bg-white shadow-2xl"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="p-6 border-b border-secondary-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="logo-icon">A</div>
                      <span className="logo-text">Ayudai</span>
                    </div>
                  </div>
                  
                  {user && (
                    <div className="flex items-center space-x-3 p-3 rounded-xl bg-secondary-50">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-semibold shadow-lg">
                        {user.name?.charAt(0)?.toUpperCase()}
                      </div>
                      <div>
                        <div className="font-semibold text-secondary-900">{user.name}</div>
                        <div className="text-sm text-secondary-500 flex items-center">
                          <Shield className="w-3 h-3 mr-1" />
                          Support Agent
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Navigation Links */}
                <div className="flex-1 py-6">
                  <div className="space-y-2 px-6">
                    {navItems.map((item, index) => (
                      <motion.div
                        key={item.path}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Link
                          to={item.path}
                          className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 ${
                            isActive(item.path)
                              ? 'bg-primary-50 text-primary-600'
                              : 'text-secondary-700 hover:bg-secondary-50'
                          }`}
                        >
                          {item.icon}
                          <span className="font-medium">{item.name}</span>
                        </Link>
                      </motion.div>
                    ))}

                    {user && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: navItems.length * 0.1 }}
                      >
                        <Link
                          to="/dashboard"
                          className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 ${
                            isActive('/dashboard')
                              ? 'bg-primary-50 text-primary-600'
                              : 'text-secondary-700 hover:bg-secondary-50'
                          }`}
                        >
                          <LayoutDashboard className="w-4 h-4" />
                          <span className="font-medium">Dashboard</span>
                        </Link>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-secondary-200">
                  {user ? (
                    <motion.button
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      onClick={handleLogout}
                      className="flex items-center space-x-3 p-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors w-full"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="font-medium">Sign Out</span>
                    </motion.button>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <Link to="/login" className="btn btn-primary w-full justify-center">
                        <LogIn className="w-4 h-4" />
                        Agent Login
                      </Link>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;