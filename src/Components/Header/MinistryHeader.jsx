import React, { useState } from 'react';
import { Download, FileText, Bell, Settings, User, ChevronDown, Globe, Shield, Activity } from 'lucide-react';

export default function MinistryHeader() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const handleExport = (type) => {
    console.log(`Exporting ${type}`);
  };

  return (
    <div className="relative">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900 opacity-95"></div>
      <div className="absolute inset-0 bg-black opacity-20"></div>
      
      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white opacity-30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 px-6 py-8 lg:px-12">
        {/* Top status bar */}
        <div className="flex items-center justify-between mb-8 text-white/80 text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>All Systems Operational</span>
            </div>
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4" />
              <span>24/7 Monitoring Active</span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4" />
              <span>Security Level: Maximum</span>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <span className="text-xs">Last Updated: 2 minutes ago</span>
            <Activity className="w-4 h-4 text-green-400" />
          </div>
        </div>

        {/* Main header content */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between">
          <div className="flex-1">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-purple-200 leading-tight">
                  Ministry Dashboard
                </h1>
                <div className="flex items-center mt-2 space-x-4">
                  <p className="text-blue-100 text-lg font-medium">Centralized Monitoring & Oversight</p>
                  <div className="hidden sm:flex items-center space-x-2 text-white/60 text-sm">
                    <span>•</span>
                    <span>Version 2.1</span>
                    <span>•</span>
                    <span>Enterprise Edition</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Key metrics preview */}
            <div className="flex flex-wrap gap-4 mt-6">
              {[
                { label: 'Active Departments', value: '24', change: '+2' },
                { label: 'Real-time Alerts', value: '7', change: '-3' },
                { label: 'Data Points', value: '1.2M', change: '+15%' }
              ].map((metric, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/20">
                  <div className="flex items-center space-x-2">
                    <span className="text-white/80 text-sm">{metric.label}</span>
                    <span className="text-green-400 text-xs">{metric.change}</span>
                  </div>
                  <div className="text-white text-lg font-bold">{metric.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced action controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-3 mt-8 xl:mt-0">
            {/* Export buttons with enhanced styling */}
            <div className="flex space-x-3">
              <button
                onClick={() => handleExport('CSV')}
                className="group flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-lg border border-blue-500/30"
              >
                <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                <span className="font-medium">Export CSV</span>
              </button>
              
              <button
                onClick={() => handleExport('PDF')}
                className="group flex items-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-700 text-white rounded-xl hover:from-emerald-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-lg border border-emerald-500/30"
              >
                <FileText className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                <span className="font-medium">Export PDF</span>
              </button>
            </div>

            {/* Notification and profile controls */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-3 bg-white/10 backdrop-blur-sm text-white rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/20"
                >
                  <Bell className="w-5 h-5" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                </button>
                
                {showNotifications && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 p-4">
                    <h3 className="font-semibold text-gray-900 mb-3">Recent Notifications</h3>
                    <div className="space-y-2">
                      <div className="flex items-start space-x-3 p-2 bg-blue-50 rounded-lg">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">System Update Available</p>
                          <p className="text-xs text-gray-600">2 minutes ago</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button className="p-3 bg-white/10 backdrop-blur-sm text-white rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/20">
                <Settings className="w-5 h-5" />
              </button>

              <div className="relative">
                <button
                  onClick={() => setShowProfile(!showProfile)}
                  className="flex items-center space-x-2 p-2 bg-white/10 backdrop-blur-sm text-white rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/20"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <ChevronDown className="w-4 h-4" />
                </button>
                
                {showProfile && (
                  <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 p-4">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Administrator</p>
                        <p className="text-sm text-gray-600">Ministry Official</p>
                      </div>
                    </div>
                    <div className="border-t border-gray-200 pt-4">
                      <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg">Profile Settings</button>
                      <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg">Security</button>
                      <button className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg">Sign Out</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
    </div>
  );
}