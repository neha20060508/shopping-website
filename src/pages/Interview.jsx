import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Interview() {
  const navigate = useNavigate();

  const questions = [
    "What is Python?",
    "What is OOP?",
    "What is a List?"
  ];

  const [index, setIndex] = useState(0);

  const nextQuestion = () => {
    if (index < questions.length - 1) {
      setIndex(index + 1);
    } else {
      navigate("/result");
    }
  };

  return (
    <div>
      <h2>{questions[index]}</h2>

      <textarea
        rows="5"
        cols="40"
        placeholder="Type Answer"
      ></textarea>

      <br /><br />

      <button onClick={nextQuestion}>
        Next
      </button>
    </div>
  );
}

export default Interview;