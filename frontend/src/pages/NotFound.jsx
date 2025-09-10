import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  ArrowLeft,
  Search,
  HeadphonesIcon,
  AlertTriangle
} from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          {/* 404 Animation */}
          <div className="relative mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.4 }}
              className="text-8xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600"
            >
              404
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, rotate: -10 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -top-4 -right-4 w-16 h-16 bg-warning-100 rounded-full flex items-center justify-center"
            >
              <AlertTriangle className="w-8 h-8 text-warning-600" />
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4"
          >
            Oops! Page Not Found
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-lg text-secondary-600 mb-8 leading-relaxed"
          >
            The page you're looking for seems to have wandered off. 
            Don't worry, even our best support agents sometimes take a wrong turn!
          </motion.p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <Link
            to="/"
            className="inline-flex items-center bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-4 rounded-xl font-semibold hover:from-primary-700 hover:to-primary-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <Home className="w-5 h-5 mr-2" />
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center bg-white text-secondary-700 px-8 py-4 rounded-xl font-semibold border border-secondary-200 hover:bg-secondary-50 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Go Back
          </button>
        </motion.div>

        {/* Help Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="bg-white rounded-2xl p-8 shadow-lg border border-secondary-100"
        >
          <div className="flex items-center justify-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
              <HeadphonesIcon className="w-6 h-6 text-white" />
            </div>
          </div>

          <h3 className="text-xl font-bold text-secondary-900 mb-4">
            Need Help Finding Something?
          </h3>

          <p className="text-secondary-600 mb-6">
            Our support team is here to help you navigate to the right place.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            <Link
              to="/"
              className="flex items-center justify-center p-4 bg-primary-50 rounded-xl hover:bg-primary-100 transition-colors group"
            >
              <Home className="w-5 h-5 text-primary-600 mr-2 group-hover:scale-110 transition-transform" />
              <span className="text-primary-700 font-medium">Home</span>
            </Link>

            <Link
              to="/request"
              className="flex items-center justify-center p-4 bg-accent-50 rounded-xl hover:bg-accent-100 transition-colors group"
            >
              <HeadphonesIcon className="w-5 h-5 text-accent-600 mr-2 group-hover:scale-110 transition-transform" />
              <span className="text-accent-700 font-medium">Get Support</span>
            </Link>

            <Link
              to="/login"
              className="flex items-center justify-center p-4 bg-secondary-50 rounded-xl hover:bg-secondary-100 transition-colors group"
            >
              <Search className="w-5 h-5 text-secondary-600 mr-2 group-hover:scale-110 transition-transform" />
              <span className="text-secondary-700 font-medium">Agent Login</span>
            </Link>
          </div>
        </motion.div>

        {/* Fun Message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="text-sm text-secondary-500 mt-8"
        >
          Error Code: 404 • Page Not Found • But Your Experience Matters! 🚀
        </motion.p>
      </div>
    </div>
  );
};

export default NotFound;
