import "./App.css";
import CategoryBar from "./components/layout/CategoryBar";
import MainLayout from "./components/layout/MainLayout";
import VideoGrid from "./components/video/VideoGrid";

function App() {
  return (
    <>
      <MainLayout>
        <CategoryBar />
        <VideoGrid />
      </MainLayout>
    </>
  );
}

export default App;
