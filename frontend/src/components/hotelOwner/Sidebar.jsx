/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { assets } from "../../assets/assets.js";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const SidebarLinks = [
    { name: "Dashboard", path: "/owner", icon: assets.dashboardIcon },
    { name: "Add Room", path: "/owner/add-room", icon: assets.addIcon },
    { name: "List Room", path: "/owner/list-room", icon: assets.listIcon },
  ];

  return (
    <motion.div
      animate={{ width: collapsed ? "4rem" : "16rem" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="h-full bg-white border-r border-gray-200 shadow-sm flex flex-col justify-between"
    >
      {/* Sidebar Links */}
      <div className="pt-6 flex flex-col gap-2">
        {SidebarLinks.map((link, index) => (
          <NavLink
            to={link.path}
            key={index}
            end
            className={({ isActive }) =>
              `flex items-center py-3 px-4 gap-4 rounded-md mx-2 transition-all duration-300 ${
                isActive
                  ? "bg-blue-600/10 text-blue-600 border-r-4 border-blue-600 font-medium"
                  : "text-gray-600 hover:bg-gray-100/80"
              }`
            }
          >
            <img
              src={link.icon}
              alt={link.name}
              className="h-6 w-6 min-w-[24px] transition-transform duration-200 group-hover:scale-110"
            />
            {!collapsed && <p className="whitespace-nowrap">{link.name}</p>}
          </NavLink>
        ))}
      </div>

      {/* Collapse Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="m-3 mb-6 flex items-center justify-center rounded-lg p-2 bg-gray-100 hover:bg-gray-200 transition-all"
      >
        <motion.img
          src={assets.arrowIcon}
          alt="toggle"
          animate={{ rotate: collapsed ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="h-4 w-4 invert opacity-70"
        />
      </button>
    </motion.div>
  );
};

export default Sidebar;
