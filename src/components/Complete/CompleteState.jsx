import React from "react";

const CompleteState = ({ onContinue }) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-md text-center max-w-sm mx-auto space-y-6">
      {/* Success icon (✓ can be replaced with an SVG later) */}
      <div className="w-16 h-16 bg-green-500 rounded-full mx-auto flex items-center justify-center text-white text-2xl font-bold">
        ✓
      </div>

      <div>
        <h2 className="text-2xl font-semibold uppercase tracking-wide mb-2">Thank you!</h2>
        <p className="text-gray-500 text-sm">We've added your card details</p>
      </div>

      <button
        onClick={onContinue}
        className="w-full bg-indigo-600 text-black py-2 rounded hover:bg-indigo-700"
      >
        Continue
      </button>
    </div>
  );
};

export default CompleteState;
