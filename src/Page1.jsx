import { useState, useEffect } from "react";

export default function MemoryGame() {
  const [sequence, setSequence] = useState([]);
  const [userInput, setUserInput] = useState([]);
  const [showSequence, setShowSequence] = useState(true);
  const [message, setMessage] = useState("");

  const generateSequence = () => {
    const nums = Array.from({ length: 4 }, () =>
      Math.floor(Math.random() * 10)
    );
    setSequence(nums);
    setUserInput([]);
    setMessage("");
    setShowSequence(true);

    setTimeout(() => {
      setShowSequence(false);
    }, 3000);
  };

  useEffect(() => {
    generateSequence();
  }, []);

  const handleClick = (num) => {
    if (showSequence) return;

    const newInput = [...userInput, num];
    setUserInput(newInput);

    for (let i = 0; i < newInput.length; i++) {
      if (newInput[i] !== sequence[i]) {
        setMessage("❌ ลำดับไม่ถูกต้อง");
        return;
      }
    }

    if (newInput.length === sequence.length) {
      setMessage("✨ ถูกต้อง! ความจำดีมาก");
    }
  };

  return (
    <div className="w-screen h-screen 
bg-gradient-to-b 
from-white 
via-blue-100 
to-slate-900 
flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 text-center">

        {/* Title */}
        <h1 className="text-3xl font-semibold text-gray-900 mb-1">
          เกมฝึกความจำ
        </h1>
        <p className="text-gray-400 mb-6">
          กดตัวเลขตามลำดับที่เห็น
        </p>

        {/* Sequence */}
        {showSequence && (
          <div className="
            text-5xl font-bold tracking-widest
            text-gray-900 mb-8
          ">
            {sequence.join(" ")}
          </div>
        )}

        {/* Number pad */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          {[0,1,2,3,4,5,6,7,8,9].map((num) => (
            <button
              key={num}
              onClick={() => handleClick(num)}
              className="
                w-16 h-16 rounded-2xl
                text-2xl font-semibold text-white
                bg-gradient-to-br from-blue-400 to-indigo-500
                shadow-md hover:shadow-lg
                active:scale-95
                transition-all duration-200
              "
            >
              {num}
            </button>
          ))}
        </div>

        {/* User input */}
        <div className="text-gray-500 mb-4">
          ที่กดไป:
          <span className="ml-2 font-semibold text-gray-900">
            {userInput.join(" ")}
          </span>
        </div>

        {/* Message */}
        {message && (
          <div className="text-lg font-semibold text-gray-700 mb-6">
            {message}
          </div>
        )}

        {/* Restart */}
        <button
          onClick={generateSequence}
          className="
            w-full py-3 rounded-xl
            text-white text-lg font-semibold
            bg-gradient-to-r from-emerald-500 to-green-500
            shadow-md hover:shadow-lg
            transition
          "
        >
          เริ่มใหม่
        </button>
      </div>
    </div>
  );
}
