import "./App.css";
import From from "./components/From";
import StudentSection from "./components/StudentSection";
import { Toaster } from "react-hot-toast";
import Header from "./components/Header";

function App() {
  return (
    <div className="app min-h-screen bg-[#0f172b]">
      <Header />
      <Toaster />
      <From />
      <StudentSection />
    </div>
  );
}

export default App;
