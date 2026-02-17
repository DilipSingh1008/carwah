import React from "react";

export default function TestimonialCard({ name, feedback }) {
  return (
    <div className="bg-blue-100 p-6 rounded-lg shadow-md">
      <p className="text-gray-800 italic mb-4">"{feedback}"</p>
      <h4 className="font-bold text-blue-900">{name}</h4>
    </div>
  );
}
