const categories = ["All", "Music", "Podcasts", "APIs", "React", "Web Development", "Gaming", "Live", "JavaScript", "TypeScript", "CSS", "UI/UX", "DevOps", "Cloud", "AI", "Data Science", "Mobile", "Open Source", "Tutorials", "News"];

const CategoryBar = () => {
  return (
    <div className="sticky top-14 bg-black z-40 py-4 flex gap-3 overflow-x-auto no-scrollbar">
      {categories.map((category) => (
        <button key={category} className="text-lg- bg-zinc-900 hover:bg-zinc-800 px-4 py-2 rounded-lg whitespace-nowrap cursor-pointer">
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryBar;
