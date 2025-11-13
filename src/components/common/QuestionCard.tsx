import type { Question } from "@/data/defaultQuestions";
import React from "react";

interface QuestionCardProps {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer }) => {
  const handleClick = (option: string) => {
    const isCorrect = option === question.answer;
    onAnswer(isCorrect);
  };

  console.log("questions", question);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-lg text-center">
      <h2 className="text-xl font-semibold mb-4 text-indigo-600">
        {question.question}
      </h2>
      <div className="flex flex-col gap-3">
        {question.options.map((opt, index) => (
          <button
            key={index}
            onClick={() => handleClick(opt)}
            className="border rounded-lg py-2 hover:bg-indigo-100 transition"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
