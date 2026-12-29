import React from "react";

const StartGame = ({ toggle }) => {
  return (
    <div className="flex  my-0 mx-auto max-w-[1180px] h-screen items-center">
      <div>
        <img src="images/dices.png" alt="" />
      </div>
      <div className="flex flex-col items-end">
        <h1 className="text-[95px] font-bold whitespace-nowrap ">Dice Game</h1>
        <button
          onClick={toggle}
          className="flex justify-center items-center w-[220px] text-white py-2.5 px-4.5 bg-black rounded-[5px] text-[16px] cursor-pointer active:scale-95 active:bg-gray-200 hover:text-black hover:bg-white border border-black transition duration-300"
        >
          Play Now
        </button>
      </div>
    </div>
  );
};

export default StartGame;
