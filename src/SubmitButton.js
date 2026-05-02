import React from "react";

function SubmitButton() {
  const handleMouseEnter = () => {
    console.log("Mouse entered button");
  };

  const handleMouseLeave = () => {
    console.log("Mouse left button");
  };

  return (
    <button
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      Submit Password
    </button>
  );
}

export default SubmitButton;