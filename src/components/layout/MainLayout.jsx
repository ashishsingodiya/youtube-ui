import Header from "./Header";
import Sidebar from "./Sidebar";

const MainLayout = ({ children }) => {
  return (
    <div className="bg-black text-white min-h-screen">
      <Header />

      <Sidebar />

      <main className="pl-[100px] py-[6px] pr-[24px]">{children}</main>
    </div>
  );
};

export default MainLayout;
