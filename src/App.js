import React from "react";

function App() {
  const handleChange = (e) => {
    console.log("User is typing:", e.target.value);
  };

  const handleMouseEnter = () => {
    console.log("Mouse entered button");
  };

  const handleMouseLeave = () => {
    console.log("Mouse left button");
  };

  return (
    <div>
      <input
        type="password"
        placeholder="Enter password"
        onChange={handleChange}
      />

      <button
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        Submit Password
      </button>
    </div>
  );
}

export default App;