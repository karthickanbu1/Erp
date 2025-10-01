import React, { useState } from "react";
import { Link } from "react-router-dom";

const TopNav = () => {
  const [showAccounting, setShowAccounting] = useState(false);
  const [showCustomerManagement, setShowCustomerManagement] = useState(false);

  // SVG icons for a self-contained component
  const HomeIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
      <polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
  );

  const FileInvoiceIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <line x1="16" y1="13" x2="8" y2="13"></line>
      <line x1="16" y1="17" x2="8" y2="17"></line>
      <line x1="10" y1="9" x2="8" y2="9"></line>
    </svg>
  );

  const ExchangeIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M21 16v-4h-5m5 0l-4 4m4-4l-4-4"></path>
      <path d="M3 8v4h5M3 12l4 4m-4-4l4-4"></path>
    </svg>
  );

  const UsersIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
      <circle cx="8.5" cy="7" r="4"></circle>
      <path d="M20 8v6M23 11h-6"></path>
    </svg>
  );

  const BookIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
    </svg>
  );

  const SettingsIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.39a2 2 0 0 0 .73 2.73l.15.08a2 2 0 0 1 1 1.73v.5a2 2 0 0 1-1 1.73l-.15.08a2 2 0 0 0-.73 2.73l.22.39a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.73v-.5a2 2 0 0 1 1-1.73l.15-.08a2 2 0 0 0 .73-2.73l-.22-.39a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  );

  const ChevronDownIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  );


  return (
    // Main navigation bar with a deep, dark gradient and a frosted glass effect
    <div className="w-full bg-gradient-to-r from-gray-800 via-gray-700 to-gray-950 border-b border-gray-700 shadow-xl backdrop-blur-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link
              to="/home"
              className="flex items-center px-4 py-2 rounded-xl text-gray-200 hover:bg-white/10 hover:text-white transition-all duration-300 group"
            >
              <HomeIcon className="mr-2 text-blue-300 group-hover:scale-110 transition-transform" />
              <span className="font-medium">Dashboard</span>
            </Link>

            {/* Accounting Dropdown */}
            <div className="relative">
              <div
                className="flex items-center px-4 py-2 rounded-xl text-gray-200 hover:bg-white/10 hover:text-white cursor-pointer transition-all duration-300 group"
                onClick={() => {
                  setShowAccounting(!showAccounting);
                  setShowCustomerManagement(false);
                }}
              >
                <FileInvoiceIcon className="mr-2 text-teal-300 group-hover:scale-110 transition-transform" />
                <span className="font-medium">Accounting</span>
                <ChevronDownIcon className={`ml-2 transition-transform duration-300 ${showAccounting ? 'rotate-180' : ''}`} />
              </div>

              {showAccounting && (
                <div className="absolute left-0 mt-2 w-64 bg-gray-800/90 backdrop-blur-lg shadow-2xl rounded-2xl border border-gray-700 overflow-hidden z-50">
                  <div className="p-2">
                    <Link
                      to="/chartofaccounts"
                      className="flex items-center px-4 py-3 text-gray-200 hover:bg-gray-700/50 hover:text-white rounded-xl transition-all duration-200 group"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mr-3 group-hover:scale-150 transition-transform"></div>
                      Chart of Accounts
                    </Link>
                    <Link
                      to="/journal"
                      className="flex items-center px-4 py-3 text-gray-200 hover:bg-gray-700/50 hover:text-white rounded-xl transition-all duration-200 group"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mr-3 group-hover:scale-150 transition-transform"></div>
                      Journal
                    </Link>
                    <Link
                      to="/journalentry"
                      className="flex items-center px-4 py-3 text-gray-200 hover:bg-gray-700/50 hover:text-white rounded-xl transition-all duration-200 group"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mr-3 group-hover:scale-150 transition-transform"></div>
                      Journal Entry
                    </Link>
                    <Link
                      to="/journalitems"
                      className="flex items-center px-4 py-3 text-gray-200 hover:bg-gray-700/50 hover:text-white rounded-xl transition-all duration-200 group"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mr-3 group-hover:scale-150 transition-transform"></div>
                      Journal Items
                    </Link>
                    <Link
                      to="/trialbalance"
                      className="flex items-center px-4 py-3 text-gray-200 hover:bg-gray-700/50 hover:text-white rounded-xl transition-all duration-200 group"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mr-3 group-hover:scale-150 transition-transform"></div>
                      Trial Balance
                    </Link>
                    <Link
                      to="/ledger"
                      className="flex items-center px-4 py-3 text-gray-200 hover:bg-gray-700/50 hover:text-white rounded-xl transition-all duration-200 group"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mr-3 group-hover:scale-150 transition-transform"></div>
                      Ledger
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/transaction"
              className="flex items-center px-4 py-2 rounded-xl text-gray-200 hover:bg-white/10 hover:text-white transition-all duration-300 group"
            >
              <ExchangeIcon className="mr-2 text-yellow-300 group-hover:scale-110 transition-transform" />
              <span className="font-medium">Transaction</span>
            </Link>

            {/* Customer Management Dropdown */}
            <div className="relative">
              <div
                className="flex items-center px-4 py-2 rounded-xl text-gray-200 hover:bg-white/10 hover:text-white cursor-pointer transition-all duration-300 group"
                onClick={() => {
                  setShowCustomerManagement(!showCustomerManagement);
                  setShowAccounting(false);
                }}
              >
                <UsersIcon className="mr-2 text-purple-300 group-hover:scale-110 transition-transform" />
                <span className="font-medium">Customer Management</span>
                <ChevronDownIcon className={`ml-2 transition-transform duration-300 ${showCustomerManagement ? 'rotate-180' : ''}`} />
              </div>

              {showCustomerManagement && (
                <div className="absolute left-0 mt-2 w-64 bg-gray-800/90 backdrop-blur-lg shadow-2xl rounded-2xl border border-gray-700 overflow-hidden z-50">
                  <div className="p-2">
                    <Link
                      to="/customer"
                      className="flex items-center px-4 py-3 text-gray-200 hover:bg-gray-700/50 hover:text-white rounded-xl transition-all duration-200 group"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mr-3 group-hover:scale-150 transition-transform"></div>
                      Customer
                    </Link>
                    <Link
                      to="/product"
                      className="flex items-center px-4 py-3 text-gray-200 hover:bg-gray-700/50 hover:text-white rounded-xl transition-all duration-200 group"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mr-3 group-hover:scale-150 transition-transform"></div>
                      Product
                    </Link>
                    <Link
                      to="/invoice"
                      className="flex items-center px-4 py-3 text-gray-200 hover:bg-gray-700/50 hover:text-white rounded-xl transition-all duration-200 group"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mr-3 group-hover:scale-150 transition-transform"></div>
                      Invoice
                    </Link>
                    <Link
                      to="/payment"
                      className="flex items-center px-4 py-3 text-gray-200 hover:bg-gray-700/50 hover:text-white rounded-xl transition-all duration-200 group"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mr-3 group-hover:scale-150 transition-transform"></div>
                      Payment
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/vendor"
              className="flex items-center px-4 py-2 rounded-xl text-gray-200 hover:bg-white/10 hover:text-white transition-all duration-300 group"
            >
              <UsersIcon className="mr-2 text-red-300 group-hover:scale-110 transition-transform" />
              <span className="font-medium">Vendor</span>
            </Link>

            <Link
              to="/notes"
              className="flex items-center px-4 py-2 rounded-xl text-gray-200 hover:bg-white/10 hover:text-white transition-all duration-300 group"
            >
              <BookIcon className="mr-2 text-orange-300 group-hover:scale-110 transition-transform" />
              <span className="font-medium">Report</span>
            </Link>

            <Link
              to="/tasks"
              className="flex items-center px-4 py-2 rounded-xl text-gray-200 hover:bg-white/10 hover:text-white transition-all duration-300 group"
            >
              <SettingsIcon className="mr-2 text-cyan-300 group-hover:scale-110 transition-transform" />
              <span className="font-medium">Settings</span>
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-gray-200 p-2 rounded-lg hover:bg-white/10 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopNav;
