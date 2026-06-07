

import React from "react";

const Button = ({ text, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-md transition"
    >
      {text}
    </button>
  );
};

export default Button;