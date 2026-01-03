import React, { useState } from 'react';
import Remainder from './Remainder.jsx';
import StudentRegistration from './studentRegistration.jsx';  

const App = () => {
  const [count, setCount] = useState(0);

  const handleAdd = () => setCount(count + 1);
  const handleSub = () => setCount(count - 1);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">

      <div className="flex items-center gap-4 bg-white shadow-md p-4 rounded-xl">
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xl hover:bg-blue-700"
        >
          +
        </button>

        <div className="text-2xl font-semibold w-10 text-center">{count}</div>

        <button
          onClick={handleSub}
          className="px-4 py-2 bg-red-600 text-white rounded-lg text-xl hover:bg-red-700"
        >
          -
        </button>
      </div>

      <div className="w-full max-w-lg my-6 border-b border-gray-300"></div>

      <Remainder />

      <div className="w-full max-w-lg my-6 border-b border-gray-300"></div>

      {/* ✅ You forgot to add this */}
      <StudentRegistration />  
    </div>
  );
};

export default App;
