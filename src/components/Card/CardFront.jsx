import React from "react";

const CardFront = ({ name, number, expiry }) => {
  return (
     <div className="w-[300px] h-[170px] md:w-[350px] md:h-[200px] bg-gradient-to-br from-[#6448FE] to-[#600594] text-white rounded-xl shadow-lg p-5 flex flex-col justify-between font-sans">
      {/* Chip & Dot */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-6 bg-white rounded-sm" />
        <div className="w-3 h-3 border border-white rounded-full" />
      </div>

      {/* Card Details */}
      <div>
        <p className="tracking-widest text-lg md:text-xl font-semibold mb-2">
          {number || '0000 0000 0000 0000'}
        </p>
        <div className="flex justify-between text-xs md:text-sm uppercase tracking-wider">
          <span>{name || 'Jane Appleseed'}</span>
          <span>{expiry || '00/00'}</span>
        </div>
      </div>
    </div>
  );
};

export default CardFront;
