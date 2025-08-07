import React from 'react'

const CardBack = ({ cvc }) => {
  return (
    <div className="w-[300px] h-[170px] md:w-[350px] md:h-[200px] bg-gray-300 rounded-xl shadow-md relative font-sans overflow-hidden">
      {/* Magnetic strip */}
      <div className="absolute top-6 left-0 w-full h-10 bg-gray-800" />

      {/* CVC area */}
      <div className="absolute top-20 md:top-24 right-6 bg-gray-400 w-4/5 h-8 flex items-center justify-end px-4 rounded">
        <span className="text-sm md:text-base font-mono text-black">{cvc || '000'}</span>
      </div>

      {/* Decorative lines */}
      <div className="absolute bottom-4 left-6 w-3/4 h-3 bg-gray-200 rounded" />
      <div className="absolute bottom-2 left-6 w-2/3 h-2 bg-gray-100 rounded" />
    </div>
  )
}

export default CardBack
