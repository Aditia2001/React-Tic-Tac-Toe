import "./App.css";
import Board from "./components/Board/Board";
import GameInfo from "./components/GameInfo/GameInfo";
import Timeline from "./components/Timeline/Timeline";
import { useState } from "react";
import winnerCondition from "./utils/winnerCondition";

function App() {
  const [timeline, setTimeline] = useState([
    {
      board: Array(9).fill(null),
      isXnext: false,
      active: Array(9).fill(true),
    },
  ]);

  const [currentStep, setCurrentStep] = useState(0);

  const board = timeline[currentStep].board;

  const isXnext = timeline[currentStep].isXnext;
  const active = timeline[currentStep].active;
  const winner = winnerCondition(board);

  const handleSquareClick = (index) => {
    if (winner) {
      return;
    }

    const newBoard = [...board];

    if (newBoard[index]) {
      return newBoard;
    }
    newBoard[index] = isXnext === false ? "O" : "X";

    const newActive = [...active];
    newActive[index] = !active;
    setTimeline([
      //copy timeline, append, replace old timeline
      ...timeline.slice(0, currentStep + 1),
      { board: newBoard, isXnext: !isXnext, active: newActive },
    ]);
    setCurrentStep(currentStep + 1);
  };

  const handleTimelineClick = (index) => {
    setCurrentStep(index);
  };

  return (
    <div className="container">
      <div className="gameContainer">
        <Board
          onAction={handleSquareClick}
          board={board}
          active={active}
          winner={winner}
        />
        <div className="infoContainer">
          <GameInfo
            isXnext={isXnext}
            winner={winner}
            currentStep={currentStep}
          ></GameInfo>
          <Timeline
            timeline={timeline}
            currentStep={currentStep}
            handleTimelineClick={handleTimelineClick}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
