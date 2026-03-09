import { useEffect, useState } from "react";

export default function MemoryTap() {
  const [activeCells, setActiveCells] = useState([]);
  const [selected, setSelected] = useState([]);
  const [show, setShow] = useState(true);
  const [message, setMessage] = useState("");

  const generateGame = () => {
    const cells = [];
    while (cells.length < 3) {
      const rand = Math.floor(Math.random() * 9);
      if (!cells.includes(rand)) cells.push(rand);
    }
    setActiveCells(cells);
    setSelected([]);
    setMessage("");
    setShow(true);

    setTimeout(() => {
      setShow(false);
    }, 2000);
  };

  useEffect(() => {
    generateGame();
  }, []);

  const handleClick = (index) => {
    if (show || selected.includes(index)) return;

    const newSelected = [...selected, index];
    setSelected(newSelected);

    if (!activeCells.includes(index)) {
      setMessage("❌ ตำแหน่งไม่ถูกต้อง");
      return;
    }

    if (newSelected.length === activeCells.length) {
      setMessage("✨ จำได้ครบ เก่งมาก");
    }
  };

  return (
    <div className="w-screen h-screen 
bg-gradient-to-b 
from-white 
via-blue-100 
to-slate-900 
flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl p-8 text-center">

        {/* Title */}
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">
          เกมจำตำแหน่ง
        </h1>
        <p className="text-gray-400 mb-6">
          จำช่องที่สว่าง แล้วกดให้ครบ
        </p>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {Array.from({ length: 9 }).map((_, i) => {
            const isActive = activeCells.includes(i);
            const isSelected = selected.includes(i);

            return (
              <button
                key={i}
                onClick={() => handleClick(i)}
                className={`
                  w-20 h-20 rounded-2xl
                  transition-all duration-200
                  ${show && isActive
                    ? "bg-gradient-to-br from-blue-400 to-indigo-500 shadow-lg"
                    : "bg-gray-200"}
                  ${isSelected
                    ? "ring-4 ring-green-400"
                    : ""}
                  active:scale-95
                `}
              />
            );
          })}
        </div>

        {/* Message */}
        {message && (
          <div className="text-lg font-semibold text-gray-700 mb-6">
            {message}
          </div>
        )}

        {/* Restart */}
        <button
          onClick={generateGame}
          className="
            w-full py-3 rounded-xl
            text-white text-lg font-semibold
            bg-gradient-to-r from-indigo-500 to-purple-500
            shadow-md hover:shadow-lg
            transition
          "
        >
          เล่นใหม่
        </button>
      </div>
    </div>
  );
}
