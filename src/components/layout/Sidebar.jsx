import { Home, PlaySquare, TvMinimalPlay, UserRound } from "lucide-react";

const sidebarItems = [
  {
    id: 1,
    label: "Home",
    icon: Home,
    active: true,
  },
  {
    id: 2,
    label: "Shorts",
    icon: PlaySquare,
  },
  {
    id: 3,
    label: "Subscriptions",
    icon: TvMinimalPlay,
  },
  {
    id: 4,
    label: "You",
    icon: UserRound,
  },
];

const Sidebar = () => {
  return (
    <aside
      className="
        fixed
        left-0
        top-14
        bottom-0
        w-[72px]
        bg-black
        flex
        flex-col
        items-center
        py-2
        px-1
        z-40
      "
    >
      {sidebarItems.map((item) => (
        <SidebarItem key={item.id} item={item} />
      ))}
    </aside>
  );
};

const SidebarItem = ({ item }) => {
  const Icon = item.icon;

  return (
    <button
      className={`
        w-full
        flex
        flex-col
        items-center
        gap-1
        py-4
        text-[10px]
        transition-colors
        cursor-pointer
        ${item.active ? "text-white" : "text-zinc-300"}
        hover:bg-zinc-900
        rounded-lg
      `}
    >
      <Icon size={24} strokeWidth={item.active ? 2.5 : 2} />

      <span>{item.label}</span>
    </button>
  );
};

export default Sidebar;
