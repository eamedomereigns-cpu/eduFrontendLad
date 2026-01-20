import { useEffect, useRef } from "react";

const ResultCard = ({ result }) => {
  const resultRef = useRef(null);

  if (!result) return null;

  return (
    <h2
      ref={resultRef}
      tabIndex="-1"
      className="predicted-score"
    >
      Predicted Score: {result}
    </h2>
  );
};

export default ResultCard;
