import React from "react";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="bg-blue-50 py-20 text-center">
      <h2 className="text-4xl font-bold mb-4 text-blue-900">
        Your Car Deserves the Best Shine
      </h2>
      <p className="text-blue-700 mb-6">
        Professional Car Cleaning Services at Your Doorstep
      </p>
      <Button text="Book Now" />
    </section>
  );
}
