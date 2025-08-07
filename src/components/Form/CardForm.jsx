import React from "react";

const CardForm = ({ card, onChange, onSubmit, errors }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {/* Cardholder Name */}
      <div>
        <label htmlFor="name" className="block text-xs font-semibold text-gray-700 tracking-wider mb-1">
          CARDHOLDER NAME
        </label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="e.g. Jane Appleseed"
          value={card.name}
          onChange={onChange}
          className={`w-full border rounded-md px-4 py-2 text-sm placeholder-gray-400 
            focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>

      {/* Card Number */}
      <div>
        <label htmlFor="number" className="block text-xs font-semibold text-gray-700 tracking-wider mb-1">
          CARD NUMBER
        </label>
        <input
          type="text"
          id="number"
          name="number"
          placeholder="e.g. 1234 5678 9123 0000"
          value={card.number}
          onChange={onChange}
          className={`w-full border rounded-md px-4 py-2 text-sm placeholder-gray-400 
            focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.number ? 'border-red-500' : 'border-gray-300'}`}
        />
        {errors.number && <p className="text-red-500 text-xs mt-1">{errors.number}</p>}
      </div>

      {/* Expiry + CVC */}
      <div className="flex space-x-3">
        {/* Expiry */}
        <div className="w-1/2">
          <label htmlFor="expiry" className="block text-xs font-semibold text-gray-700 tracking-wider mb-1">
            EXP. DATE (MM/YY)
          </label>
          <input
            type="text"
            id="expiry"
            name="expiry"
            placeholder="MM/YY"
            value={card.expiry}
            onChange={onChange}
            className={`w-full border rounded-md px-3 py-2 text-sm placeholder-gray-400 
              focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.expiry ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.expiry && <p className="text-red-500 text-xs mt-1">{errors.expiry}</p>}
        </div>

        {/* CVC */}
        <div className="w-1/2">
          <label htmlFor="cvc" className="block text-xs font-semibold text-gray-700 tracking-wider mb-1">
            CVC
          </label>
          <input
            type="text"
            id="cvc"
            name="cvc"
            placeholder="e.g. 123"
            value={card.cvc}
            onChange={onChange}
            className={`w-full border rounded-md px-3 py-2 text-sm placeholder-gray-400 
              focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.cvc ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.cvc && <p className="text-red-500 text-xs mt-1">{errors.cvc}</p>}
        </div>
      </div>

      {/* Confirm Button */}
      <button
        type="submit"
        className="w-full bg-[#21092f] text-black py-3 rounded-md text-sm font-medium tracking-wide hover:bg-[#350f4e] transition"
      >
        Confirm
      </button>
    </form>
  );
};

export default CardForm;
