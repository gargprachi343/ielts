import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: "Home", href: "#", gradient: "from-purple-500 to-pink-500" },
    { name: "Stories", href: "#stories", gradient: "from-blue-500 to-teal-500" },
    { name: "Shop", href: "#shop", gradient: "from-orange-500 to-yellow-500" },
    { name: "Feedback", href: "#feedback", gradient: "from-green-500 to-emerald-500" },
  ];

  return (
    <nav className="fixed w-full top-0 left-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center py-3">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="IELTS Prep" className="h-12 w-auto" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            IELTS Prep
          </h1>
        </div>

        {/* Menu Button */}
        <div className="relative">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`px-4 py-2 rounded-xl font-medium transition-all duration-300
              ${isMenuOpen 
                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30"
                : "bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 hover:shadow-md"
              }`}
          >
            Menu
          </button>

          {/* Dropdown Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-48 rounded-2xl bg-white shadow-xl ring-1 ring-black ring-opacity-5 overflow-hidden"
              >
                <div className="p-2 space-y-1">
                  {menuItems.map((item) => (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300
                        hover:bg-gradient-to-r ${item.gradient} hover:text-white
                        group relative overflow-hidden`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="relative z-10">{item.name}</span>
                      <motion.div
                        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100"
                        initial={false}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
}
