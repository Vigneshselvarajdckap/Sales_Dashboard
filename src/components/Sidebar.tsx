import { FiHome, FiFileText, FiBarChart2, FiSettings, FiLogOut } from "react-icons/fi";

function Sidebar() {
  return (
    <div className="w-24 bg-[#111735] flex flex-col items-center py-8 justify-between border-r border-white/5">
      
      {/* Top Section */}
      <div className="flex flex-col items-center gap-8">
        {/* Logo */}
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl font-bold shadow-lg">
          S
        </div>

        {/* Active Icon */}
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg cursor-pointer">
          <FiHome size={22} className="text-white" />
        </div>

        {/* Other Icons */}
        <div className="w-12 h-12 rounded-xl hover:bg-[#1B2347] flex items-center justify-center cursor-pointer transition-all">
          <FiFileText size={22} className="text-gray-400 hover:text-white" />
        </div>

        <div className="w-12 h-12 rounded-xl hover:bg-[#1B2347] flex items-center justify-center cursor-pointer transition-all">
          <FiBarChart2 size={22} className="text-gray-400 hover:text-white" />
        </div>

        <div className="w-12 h-12 rounded-xl hover:bg-[#1B2347] flex items-center justify-center cursor-pointer transition-all">
          <FiSettings size={22} className="text-gray-400 hover:text-white" />
        </div>
      </div>

      {/* Bottom */}
      <div className="w-12 h-12 rounded-xl hover:bg-red-500/20 flex items-center justify-center cursor-pointer transition-all">
        <FiLogOut size={22} className="text-red-400" />
      </div>
    </div>
  );
}

export default Sidebar;