import { useState } from "react";
import { FiPlus, FiInfo } from "react-icons/fi";
import { FaRegCalendarAlt } from "react-icons/fa";

const DashboardHeader = ({ categories, onAddWidget }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const handleAddWidget = (categoryId = null) => {
    onAddWidget(categoryId); // Pass categoryId or null if creating new category
    setShowDropdown(false);
  };

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 relative">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">CNAPP Dashboard</h1>
      </div>
      <div className="flex items-center space-x-2 mt-4 sm:mt-0">
        {/* Add Widget Dropdown */}
        <div className="relative">
          <button
            className="flex items-center bg-white border border-brand-border text-gray-700 px-4 py-2 rounded-md shadow-sm hover:bg-gray-50"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <FiPlus className="mr-2" /> Add Widget
          </button>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
              <div
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => handleAddWidget(null)}
              >
                Create New Category & Widget
              </div>
              <div className="border-t border-gray-200"></div>
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => handleAddWidget(cat.id)}
                >
                  Add to "{cat.name}"
                </div>
              ))}
            </div>
          )}
        </div>

        <button className="p-2 bg-white border border-brand-border rounded-md shadow-sm hover:bg-gray-50">
          <FiInfo size={20} />
        </button>
        <button className="flex items-center bg-white border border-brand-border px-4 py-2 rounded-md shadow-sm hover:bg-gray-50">
          <FaRegCalendarAlt className="mr-2" /> Last 2 days
        </button>
      </div>
    </div>
  );
};

export default DashboardHeader;
