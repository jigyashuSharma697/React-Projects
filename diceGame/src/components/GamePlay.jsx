import React from "react";
import TotalScore from "./TotalScore";
import NumberSelector from "./NumberSelector";
import RollDice from "./RollDice";
import { useState } from "react";

const GamePlay = () => {
  const [selectedNumber, setSelectedNumber] = useState();
  const [currentDice, setCurrentDice] = useState(1);

  const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  };

  const rollDice = () => {
    const randomNumber = generateRandomNumber(1, 7);

    setCurrentDice((prev) => randomNumber);
  };

  return (
    <div className="pt-[70px]">
      <div className="flex justify-around items-end">
        <TotalScore />
        <NumberSelector selectedNumber={selectedNumber}
        setSelectedNumber={setSelectedNumber} />
      </div>
      <RollDice currentDice={currentDice}
      rollDice={rollDice} />
    </div>
  );
};

export default GamePlay;
