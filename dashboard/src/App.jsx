import "./App.css";
import Dashboard from "./Components/Dashboard";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";

function App() {
  return (
    <div className="bg-red-200 w-full">
      <Navbar />

      <div className="flex">
        {/* Sidebar */}
        <Sidebar />
       
        
          <Dashboard />
       
      </div>
    </div>
  );
}

export default App;
