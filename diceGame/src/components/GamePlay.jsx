import React from "react";
import TotalScore from "./TotalScore";
import NumberSelector from "./NumberSelector";
import RollDice from "./RollDice";

const GamePlay = () => {
  return (
    <div className="pt-[70px]">
      <div className="flex justify-around items-end">
        <TotalScore />
        <NumberSelector />
      </div>
      <RollDice />
    </div>
  );
};

export default GamePlay;
