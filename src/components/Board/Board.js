import Square from "../Square/Square";

const Board = ({ onAction, board, active, winner }) => {
  const handleSquareClick = (index) => {
    onAction(index);
  };
  return (
    <div className="board">
      <div className="row">
        <Square
          onclick={() => handleSquareClick(0)}
          value={board[0]}
          active={active[0]}
          winner={winner}
        />
        <Square
          onclick={() => handleSquareClick(1)}
          value={board[1]}
          active={active[1]}
          winner={winner}
        />
        <Square
          onclick={() => handleSquareClick(2)}
          value={board[2]}
          active={active[2]}
          winner={winner}
        />
      </div>
      <div className="row">
        <Square
          onclick={() => handleSquareClick(3)}
          value={board[3]}
          active={active[3]}
          winner={winner}
        />
        <Square
          onclick={() => handleSquareClick(4)}
          value={board[4]}
          active={active[4]}
        />
        <Square
          onclick={() => handleSquareClick(5)}
          value={board[5]}
          active={active[5]}
          winner={winner}
        />
      </div>
      <div className="row">
        <Square
          onclick={() => handleSquareClick(6)}
          value={board[6]}
          active={active[6]}
          winner={winner}
        />
        <Square
          onclick={() => handleSquareClick(7)}
          value={board[7]}
          active={active[7]}
          winner={winner}
        />
        <Square
          onclick={() => handleSquareClick(8)}
          value={board[8]}
          active={active[8]}
          winner={winner}
        />
      </div>
    </div>
  );
};

export default Board;
