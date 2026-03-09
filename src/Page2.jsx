import { useState, useEffect } from "react";

const colors = [
  { word: "แดง", color: "text-red-500" },
  { word: "น้ำเงิน", color: "text-blue-500" },
  { word: "เขียว", color: "text-green-500" },
  { word: "ม่วง", color: "text-purple-500" },
];

export default function Page2() {
  const [current, setCurrent] = useState({});
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("");

  const generateRound = () => {
    const randomWord = colors[Math.floor(Math.random() * colors.length)];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setCurrent({
      text: randomWord.word,
      colorClass: randomColor.color,
      correct: randomColor.word,
    });
    setMessage("");
  };

  useEffect(() => {
    generateRound();
  }, []);

  const handleAnswer = (choice) => {
    if (choice === current.correct) {
      setScore(score + 1);
      setMessage("✅ ถูกต้อง!");
    } else {
      setMessage("❌ ผิด ลองใหม่");
    }

    setTimeout(() => {
      generateRound();
    }, 800);
  };

  return (
    <div className="
      w-screen h-screen 
      bg-gradient-to-b 
      from-white 
      via-blue-100 
      to-slate-900 
      flex items-center justify-center px-4
    ">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 text-center">

        <h1 className="text-2xl font-semibold mb-4">
          เกมเลือกสีให้ถูก
        </h1>

        <div className={`text-5xl font-bold mb-8 ${current.colorClass}`}>
          {current.text}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {colors.map((c) => (
            <button
              key={c.word}
              onClick={() => handleAnswer(c.word)}
              className="py-3 rounded-xl bg-gray-200 hover:bg-gray-300 transition"
            >
              {c.word}
            </button>
          ))}
        </div>

        <div className="text-lg font-semibold mb-2">
          คะแนน: {score}
        </div>

        {message && (
          <div className="text-gray-600">
            {message}
          </div>
        )}
      </div>
    </div>
  );
} 