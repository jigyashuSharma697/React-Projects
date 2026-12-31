import React, { useState } from "react";

const RollDice = ({currentDice, rollDice}) => {
  return (
    <div className="flex items-center mt-12 flex-col">
      <div className="cursor-pointer" onClick={rollDice}>
        <img src={`/images/dice/dice_${currentDice}.png`} alt="dice 1" />
      </div>
      <p className="text-2xl">Click on Dice to roll</p>
    </div>
  );
};

export default RollDice;
