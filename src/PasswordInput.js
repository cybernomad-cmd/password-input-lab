import React from "react";

function PasswordInput() {
  const handleChange = (e) => {
    console.log("User is typing:", e.target.value);
  };

  return (
    <input
      type="password"
      onChange={handleChange}
    />
  );
}

export default PasswordInput;