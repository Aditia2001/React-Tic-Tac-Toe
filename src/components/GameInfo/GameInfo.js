const GameInfo = ({ isXnext, winner, currentStep }) => {
  return (
    <div className="gameInfo">
      {winner ? (
        <h2>
          {winner} {"Is The Winner :)"}{" "}
        </h2>
      ) : winner === undefined && currentStep === 9 ? (
        <h2> {"Ther Is No Winner :("}</h2>
      ) : (
        <h2> {isXnext === false ? "Now O turn" : "Now X turn"}</h2>
      )}
    </div>
  );
};

export default GameInfo;
