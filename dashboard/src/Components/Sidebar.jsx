import React from "react";
import { FaSearch, FaShoppingCart, FaStoreAlt, FaTachometerAlt, FaUser } from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="w-54  text-black bg-amber-100 px-4 h-screen ">
      <h1>CWY SHOP</h1>

      <ul className="flex flex-col">
        <li  className="flex  items-center gap-2 py-3 px-2  hover:bg-blue-800">
        <FaTachometerAlt />
          <span>Dashboard</span>

        </li>
        <li  className="flex   items-center gap-2 py-3 px-2 hover:bg-blue-800  hover:text-white">
        <FaShoppingCart />
          <span>ShoppingCart</span>

        </li>
        <li  className="flex  items-center gap-2 py-3 px-2  hover:bg-blue-800  hover:text-white">
        <FaUser />
          <span>user</span>

        </li>
         <li  className="flex  items-center gap-2 py-3 px-2  hover:bg-blue-800 hover:text-white">
        <FaStoreAlt />
          <span>setting</span>

        </li>
      
      </ul>
    </div>
  );
};

export default Sidebar;
