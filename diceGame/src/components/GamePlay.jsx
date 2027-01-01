import React from "react";
import TotalScore from "./TotalScore";
import NumberSelector from "./NumberSelector";
import RollDice from "./RollDice";
import { useState } from "react";

const GamePlay = () => {
  const [score, setScore] = useState(0);
  const [error, setError] = useState("");
  const [selectedNumber, setSelectedNumber] = useState();
  const [currentDice, setCurrentDice] = useState(1);

  const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  };

  const resetScore = () => {
    setScore(0);
    setSelectedNumber(undefined);
    setCurrentDice(1);
  }

  const rollDice = () => {

    if(!selectedNumber) {
      setError("Please select a number before rolling the dice.");
      return;
    }
    setError("");
    

    setScore((prev) => prev + (selectedNumber - randomNumber));

    const randomNumber = generateRandomNumber(1, 7);

    setCurrentDice((prev) => randomNumber);

    setSelectedNumber(undefined);
  };

  return (
    <div className="pt-[70px]">
      <div className="flex justify-around items-end">
        <TotalScore score={score} />
        <NumberSelector
          error={error}
          setError={setError}
          selectedNumber={selectedNumber}
          setSelectedNumber={setSelectedNumber}
        />
      </div>
      <RollDice currentDice={currentDice} rollDice={rollDice} resetScore={resetScore} />
    </div>
  );
};

export default GamePlay;
