import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

import Home from "./Home";
import Employees from "./Employees";

import { Routes, Route } from "react-router-dom";

function Dashboard() {
  return (
    <div className="h-screen flex flex-col">
      <Header />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-5 overflow-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/employees"
              element={<Employees />}
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;