import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import AddTask from "./pages/AddTask";
import AllTask from "./pages/AllTask";
import EditTask from "./pages/EditTask";
import Footer from "./components/Footer";
import Header from "./components/Header";

function App() {
  return (
    <div className="min-h-dvh flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/add-task" element={<AddTask />} />
          <Route path="/all-task" element={<AllTask />} />
          <Route path="/edit-task" element={<EditTask />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
