const RollDice = ({
  currentDice,
  rollDice,
  resetScore,
  showRules,
  setShowRules,
}) => {
  return (
    <div className="flex items-center mt-12 flex-col">
      <div className="cursor-pointer" onClick={rollDice}>
        <img
          src={`/images/dice/dice_${currentDice}.png`}
          alt={`dice ${currentDice}`}
        />
      </div>
      <p className="text-2xl font-medium">Click on Dice to roll</p>
      <div className="flex flex-col">
        <button
          onClick={resetScore}
          className="bg-white text-black border border-black px-6 py-2 rounded-lg mt-4 cursor-pointer"
        >
          Reset Game
        </button>
        <button
          onClick={() => setShowRules((prev) => !prev)}
          className="bg-black text-white px-6 py-2 rounded-lg mt-4 cursor-pointer"
        >
          {showRules ? "Hide Results" : "Show Results"}
        </button>
      </div>
    </div>
  );
};

export default RollDice;
