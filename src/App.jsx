import { Link, Route, Routes } from "react-router-dom";

import Home from "./Home.jsx";
import Page1 from "./Page1.jsx";
import Page2 from "./Page2.jsx";
import Credits from "./Credits.jsx";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800 bg-gray-100">

      {/* ===== Header ===== */}
      <header className="px-4 py-6 bg-white border-b border-gray-200 sm:px-8">
        <div className="flex items-center justify-between mx-auto max-w-7xl">
          
          <Link to="/" className="text-2xl font-bold tracking-tight text-indigo-600 hover:opacity-80 transition">
            เตรียมสมองให้พร้อมในทุกเช้า 🧠
          </Link>

          <nav className="hidden space-x-8 text-sm font-medium text-gray-600 md:flex">
            <Link to="/home" className="transition hover:text-indigo-500">
              จำตำแหน่ง
            </Link>
            <Link to="/page1" className="transition hover:text-indigo-500">
              จำตัวเลข
            </Link>
            <Link to="/page2" className="transition hover:text-indigo-500">
              เลือกสีให้ถูก
            </Link>
            <Link to="/credits" className="transition hover:text-indigo-500">
              Credit
            </Link>
          </nav>
        </div>
      </header>

      {/* ===== Main ===== */}
      <main className="flex flex-col items-center justify-center flex-grow px-6 text-center">

        <Routes>
          <Route path="/" element={<Welcome />} />

          <Route path="/home" element={<Home />} />
          <Route path="/page1" element={<Page1 />} />
          <Route path="/page2" element={<Page2 />} />
          <Route path="/credits" element={<Credits />} />
        </Routes>

      </main>

      {/* ===== Footer ===== */}
      <footer className="py-8 bg-white border-t border-gray-200">
        <div className="px-4 mx-auto text-center max-w-7xl">
          <p className="text-sm tracking-widest text-gray-400 uppercase">
            66111528 PUTTHIPONG LOMCHAN
          </p>
        </div>
      </footer>

    </div>
  );
}


/* ==========================
   หน้า Welcome
========================== */
function Welcome() {
  return (
    <div className="max-w-3xl mx-auto">

      <h2 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6">
        เตรียมสมองให้พร้อมในทุกเช้า 🧠
      </h2>

      <p className="text-lg md:text-xl text-slate-500 leading-relaxed">
        เลือกเครื่องมือฝึกความจำสั้นๆ เพียงวันละ 5 นาที
        เพื่อให้คุณมีสมาธิและจดจำเรื่องสำคัญในชีวิตได้ดีขึ้น
      </p>

    </div>
  );
}