import React, { useState } from "react";

const NumberSelector = () => {
  const arr = [1, 2, 3, 4, 5, 6];
  const [selectedNumber, setSelectedNumber] = useState();

  console.log(selectedNumber);

  return (
    <div>
      {arr.map((value, i) => (
        <div
          key={i}
          onClick={() => setSelectedNumber(value)}
          className={`h-[72px] w-[72px] border border-black grid place-items-center text-[24px] font-bold cursor-pointer ${value === selectedNumber ? 'bg-black text-white': 'bg-white text-black'}`}
        >
          {value}
        </div>
      ))}
    </div>
  );
};

export default NumberSelector;
