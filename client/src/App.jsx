import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyMemes from "./pages/MyMemes";
import Search from "./pages/Search";
import Upload from "./pages/Upload";
import EditMeme from "./pages/EditMeme";
import MyReactions from "./pages/MyReactions";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/my" element={<MyMemes />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/edit/:id" element={<EditMeme />} />
        <Route path="/reactions" element={<MyReactions />} />


      </Routes>
    </div>
  );
}
