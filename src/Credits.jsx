export default function เครดิต() {
  return (
    <div className="
      w-screen h-screen 
      bg-gradient-to-b 
      from-white 
      via-blue-100 
      to-slate-900 
      flex items-center justify-center px-4
    ">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-10 text-center">

        <h1 className="text-3xl font-bold text-slate-900 mb-6">
          Credit
        </h1>

        <div className="space-y-4 text-gray-700">

          <div>
            <p className="text-sm text-gray-400 uppercase tracking-widest">
              ผู้พัฒนา
            </p>
            <p className="text-xl font-semibold mt-1">
              พุฒิพงศ์ ล้อมจันทร์
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400 uppercase tracking-widest">
              รหัสนักศึกษา
            </p>
            <p className="text-lg font-medium mt-1">
              66111528
            </p>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              โปรเจค: เว็บแอปบริหารสมอง (Brain Training Web App)
            </p>
            <p className="text-sm text-gray-500">
              พัฒนาโดย React + Tailwind CSS
            </p>
          </div>

        </div>

        <div className="mt-8 text-xs text-gray-400">
          © 2026 All Rights Reserved
        </div>

      </div>
    </div>
  );
}