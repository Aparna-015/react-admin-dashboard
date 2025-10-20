import "./App.css";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";

function App() {
  return (
    <div className="bg-red-200 w-full">
      <Navbar />
 <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar />    </div>
        </div>
  );
}

export default App;
