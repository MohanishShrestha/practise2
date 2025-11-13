import React from "react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const Navbar: React.FC = () => {
  const [active, setActive] = useState("Home");

  const navItems = ["Home", "About Us", "Contact"];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600">TodoApp</h1>

        <ul className="flex space-x-8">
          {navItems.map((item) => (
            <li key={item}>
              <button
                onClick={() => setActive(item)}
                className={cn(
                  "relative text-gray-700 font-medium transition duration-200 hover:text-indigo-600",
                  active === item && "text-indigo-600"
                )}
              >
                {item}
                <span
                  className={cn(
                    "absolute left-0 -bottom-1 w-0 h-0.5 bg-indigo-600 transition-all duration-300",
                    active === item ? "w-full" : "hover:w-full"
                  )}
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
