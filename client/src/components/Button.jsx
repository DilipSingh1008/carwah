import React from "react";

export default function Button({ text }) {
  return (
    <button className="bg-yellow-400 hover:bg-yellow-500 text-white px-6 py-3 rounded-full font-semibold">
      {text}
    </button>
  );
}
