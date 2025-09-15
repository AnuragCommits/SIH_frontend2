import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Phone,
  Heart,
  Users,
  Brain,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from "lucide-react";


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const navigationItems = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Services", to: "/services", hasDropdown: true },
    { name: "Resources", to: "/resources" },
    { name: "Contact", to: "/contact" },
    { name: "Admin", to: "/admin" },
    { name: "Ministry", to: "/adminMain" },
    { name: "Login", to: "/login" },
    { name: "StakeHolder", to: "/sdq" },
    { name: "ErpDetails", to: "/erpDetails" },

  ];

  const serviceItems = [
    { name: "Mental Health Screening", to: "/screening", icon: Brain },
    { name: "Therapeutic Resources", to: "/therapy", icon: Heart },
    { name: "Professional Support", to: "/professionals", icon: Users },
    { name: "Crisis Support", to: "/crisis", icon: Phone },
  ];

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            {/* Icon box */}
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Brain className="h-6 w-6 text-white" />
            </div>

            {/* Text section */}
            <div className="ml-3">
              <h1 className="text-xl font-bold text-gray-900">Sukoon JK</h1>
              <p className="text-xs text-gray-500">Healing J&amp;K</p>
            </div>
          </div>


          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigationItems.map((item) => (
              <div key={item.name} className="relative">
                {item.hasDropdown ? (
                  <div
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    <button className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium flex items-center transition-colors duration-200">
                      {item.name}
                      <ChevronDown className="ml-1 h-4 w-4" />
                    </button>

                    {isServicesOpen && (
                      <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-lg border border-gray-100 py-2">
                        {serviceItems.map((service) => (
                          <NavLink
                            key={service.name}
                            to={service.to}
                            className={({ isActive }) =>
                              `flex items-center px-4 py-3 text-sm ${isActive
                                ? "text-blue-600 bg-blue-50"
                                : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                              }`
                            }
                          >
                            <service.icon className="h-5 w-5 mr-3 text-gray-400" />
                            {service.name}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      isActive
                        ? "text-blue-600 border-b-2 border-blue-600 px-3 py-2 font-medium"
                        : "text-gray-700 hover:text-blue-600 px-3 py-2 font-medium"
                    }
                  >
                    {item.name}
                  </NavLink>
                )}
              </div>
            ))}
          </nav>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 flex items-center">
              <Phone className="h-4 w-4 mr-2" />
              Crisis: 14416
            </button>

            {/* Profile dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-full"
              >
                <User className="h-5 w-5" />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-1">
                  <NavLink
                    to="/profile"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <User className="h-4 w-4 mr-3" />
                    Profile
                  </NavLink>
                  <NavLink
                    to="/settings"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <Settings className="h-4 w-4 mr-3" />
                    Settings
                  </NavLink>
                  <hr className="my-1" />
                  <NavLink
                    to="/login"
                    onClick={() => {
                      localStorage.clear();
                      sessionStorage.clear();
                    }}
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <LogOut className="h-4 w-4 mr-3" />
                    Sign Out
                  </NavLink>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600 p-2"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="space-y-2">
              {navigationItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.to}
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600 bg-blue-50 block px-4 py-2 text-sm font-medium rounded-lg"
                      : "text-gray-700 hover:text-blue-600 hover:bg-gray-50 block px-4 py-2 text-sm font-medium rounded-lg"
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <div className="pt-4 mt-4 border-t border-gray-200">
                <button className="w-full bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center justify-center">
                  <Phone className="h-4 w-4 mr-2" />
                  Crisis Support: 988
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
