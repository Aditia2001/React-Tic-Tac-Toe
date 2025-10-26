const Square = ({ value, onclick, active, winner }) => {
  return (
    <>
      {winner ? (
        <div className="square" onClick={onclick} data-active="false">
          {value}
        </div>
      ) : (
        <div className="square" onClick={onclick} data-active={active}>
          {value}
        </div>
      )}
    </>
  );
};

export default Square;
