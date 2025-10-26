import React from "react";
import Button from "../Button/Button";
// import React from "react";

const Timeline = ({ timeline, currentStep, handleTimelineClick }) => {
  return (
    <>
      <div className="historyContainer">
        <h2>History</h2>
        {timeline.map((_, index) => {
          let buttonText = `Langkah #${index}`;
          if (index === 0) {
            buttonText = "Mulai dari awal!";
          }
          return (
            <Button
              active={currentStep === index}
              key={index}
              onClick={() => handleTimelineClick(index)}
            >
              {buttonText}
            </Button>
          );
        })}
      </div>
    </>
  );
};

export default Timeline;
