import React, { useState } from "react";
import Profile from "./Profile";

function App() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({
    name: "Sara",
    age: 25,
  });

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-indigo-600 mb-6">
        React Debugging Example
      </h1>

      <div className="bg-white shadow-lg rounded-2xl p-6 w-80 mb-6">
        <p className="text-gray-700 mb-3">Counter: {count}</p>
        <button
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
        >
          Increase
        </button>
      </div>

      <Profile user={user} />
    </div>
  );
}

export default App;

