import { Bell, Menu, Mic, Plus, Search } from "lucide-react";
import ytIcon from "../../assets/youtube-icon.svg";
import ytText from "../../assets/youtube-text.svg";

const Header = () => {
  
  return (
    <header className="sticky top-0 z-10 h-14 bg-black flex items-center justify-between px-4 text-white">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-zinc-800 rounded-full transition cursor-pointer">
          <Menu size={24} />
        </button>

        <div className="flex items-center gap-[1.5px] cursor-pointer">
          <img src={ytIcon} alt="Youtube icon" />
          <img src={ytText} alt="Youtube text" />
        </div>
      </div>

      {/* Middle Section */}
      <div className="flex items-center flex-1 max-w-3xl mx-10">
        <div className="flex flex-1 items-center">
          <input
            type="text"
            placeholder="Search"
            className="
              w-full
              bg-black
              border
              border-zinc-700
              rounded-l-full
              px-4
              py-2
              outline-none
              text-white
              placeholder:text-zinc-400
              focus:border-blue-500
              h-10
            "
          />

          <button
            className="
              px-6
              py-2
              border
              border-l-0
              border-zinc-700
              bg-zinc-900
              rounded-r-full
              hover:bg-zinc-800
              h-10
              cursor-pointer
            "
          >
            <Search size={22} />
          </button>
        </div>

        <button className="ml-4 p-3 bg-zinc-900 hover:bg-zinc-800 rounded-full transition cursor-pointer">
          <Mic size={20} />
        </button>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 px-4 py-2 rounded-full transition cursor-pointer">
          <Plus size={20} />
          <span className="font-medium">Create</span>
        </button>

        <button className="p-2 hover:bg-zinc-800 rounded-full transition cursor-pointer">
          <Bell size={22} />
        </button>

        <div className="w-9 h-9 rounded-full bg-orange-500 flex items-center justify-center font-semibold text-sm cursor-pointer cursor-pointer">A</div>
      </div>
    </header>
  );
};

export default Header;
