import React from "react";
import type { Question } from "../../data/defaultQuestions";

interface QuestionListProps {
  questions: Question[];
  onEdit: (question: Question) => void;
  onDelete: (id: number) => void;
}

const QuestionList: React.FC<QuestionListProps> = ({ questions, onEdit, onDelete }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-2xl mt-6">
      <h2 className="text-xl font-semibold mb-4 text-indigo-600">📋 Stored Questions</h2>
      {questions.length === 0 ? (
        <p className="text-gray-500">No questions yet.</p>
      ) : (
        <ul className="space-y-3">
          {questions.map((q) => (
            <li
              key={q.id}
              className="flex justify-between items-center border p-3 rounded-lg hover:bg-gray-50"
            >
              <div>
                <p className="font-medium">{q.question}</p>
                <p className="text-sm text-gray-500">Answer: {q.answer}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(q)}
                  className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(q.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default QuestionList;
