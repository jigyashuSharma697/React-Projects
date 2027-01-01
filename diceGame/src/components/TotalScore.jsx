import React from "react";

const TotalScore = ({ score }) => {
  return (
    <div className="text-center max-w-[200px]">
      <h1 className="text-[100px] leading-[100px] font-bold">{score}</h1>
      <p className="text-[24px] font-medium">Total Score</p>
    </div>
  );
};

export default TotalScore;
