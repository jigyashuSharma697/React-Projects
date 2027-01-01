const NumberSelector = ({
  selectedNumber,
  setSelectedNumber,
  setError,
  error,
}) => {
  const arr = [1, 2, 3, 4, 5, 6];

  const numberSelectorHandler = (value) => {
    setSelectedNumber(value);
    setError("");
  };

  return (
    <div className="flex flex-col items-end">
      <div className="flex gap-6">
        {arr.map((value, i) => (
          <div
            key={i}
            onClick={() => numberSelectorHandler(value)}
            className={`h-[72px] w-[72px] border border-black grid place-items-center text-[24px] font-bold cursor-pointer ${
              value === selectedNumber
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            {value}
          </div>
        ))}
      </div>
      <p className="text-[24px] font-bold mt-4">Select Number</p>
    </div>
  );
};

export default NumberSelector;
