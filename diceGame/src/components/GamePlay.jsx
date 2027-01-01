import React from "react";
import TotalScore from "./TotalScore";
import NumberSelector from "./NumberSelector";
import RollDice from "./RollDice";
import { useState } from "react";

const GamePlay = () => {
  const [score, setScore] = useState(0);

  const [showRules, setShowRules] = useState(false);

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
    setError("");
    setShowRules(false);
  };

  const rollDice = () => {
    if (!selectedNumber) {
      setError("Please select a number before rolling the dice.");
      return;
    }
    setError("");

    const randomNumber = generateRandomNumber(1, 7);
    setCurrentDice(randomNumber);
    setScore((prev) => prev + (selectedNumber - randomNumber));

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

      <RollDice
        currentDice={currentDice}
        rollDice={rollDice}
        resetScore={resetScore}
        showRules={showRules}
        setShowRules={setShowRules}
      />

      {showRules && (
        <div
          onClick={() => setShowRules(false)}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
        >
          {/* e.stopPropagation() taaki box ke andar click karne par popup band na ho */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border-2 border-black rounded-xl p-8 max-w-[420px] w-full text-center shadow-2xl"
          >
            <h2 className="text-3xl font-bold">Game Result</h2>

            <p className="text-xl font-medium mt-4">
              Total Score: <span className="font-bold text-2xl">{score}</span>
            </p>

            <p className="text-lg font-medium mt-2">
              {score > 0
                ? "You are Winning!"
                : score < 0
                  ? "You are Losing!"
                  : "Score is Neutral (0)"}
            </p>

            <button
              onClick={() => setShowRules(false)}
              className="mt-6 bg-black text-white px-6 py-2 rounded-lg font-medium cursor-pointer hover:bg-gray-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GamePlay;
