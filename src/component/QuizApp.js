import React, { useState } from "react";

export default function QuizApp() {
  const question = {
    question: "ReactJS dùng để làm gì?",
    answers: ["Mobile App", "Web UI", "Hệ điều hành", "Cơ sở dữ liệu"],
    correct: "Web UI",
  };

  const [selected, setSelected] = useState(null);

  const handleAnswerClick = (answer) => {
    setSelected(answer);
  };

  return (
    <div style={{ fontFamily: "Arial", margin: "20px", lineHeight: "1.6" }}>
      <h2>Bài 5: Quiz App</h2>

      <p style={{ fontWeight: "bold" }}>{question.question}</p>
      {question.answers.map((answer, index) => {
        let bg = "white";
        let color = "black";

        if (selected) {
          if (answer === question.correct) {
            bg = "lightgreen"; // đúng
          }
          if (answer === selected && answer !== question.correct) {
            bg = "salmon"; // sai
          }
          color = "black";
        }

        return (
          <button
            key={index}
            onClick={() => handleAnswerClick(answer)}
            disabled={!!selected}
            style={{
              margin: "5px",
              padding: "6px 12px",
              border: "1px solid gray",
              borderRadius: "4px",
              cursor: selected ? "not-allowed" : "pointer",
              backgroundColor: bg,
              color: color,
            }}
          >
            {answer}
          </button>
        );
      })}
    </div>
  );
}
