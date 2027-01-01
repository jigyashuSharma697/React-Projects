const RollDice = ({ currentDice, rollDice, resetScore }) => {
  return (
    <div className="flex items-center mt-12 flex-col">
      <div className="cursor-pointer" onClick={rollDice}>
        <img
          src={`/images/dice/dice_${currentDice}.png`}
          alt={`dice ${currentDice}`}
        />
      </div>
      <p className="text-2xl">Click on Dice to roll</p>
      <button
        onClick={resetScore}
        className="bg-black text-white px-6 py-2 rounded-lg mt-4 cursor-pointer"
      >
        Reset Game
      </button>
    </div>
  );
};

export default RollDice;
