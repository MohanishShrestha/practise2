import React, { useEffect, useState } from "react";
import type { Question } from "../../data/defaultQuestions";


interface QuestionFormProps {
  onAdd: (q: Question) => void;
  existing?: Question | null;
  onCancel: () => void;
}

const QuestionForm: React.FC<QuestionFormProps> = ({ onAdd, existing, onCancel }) => {
  const [question, setQuestion] = useState(existing?.question || "");
  const [options, setOptions] = useState(existing?.options.join(", ") || "");
  const [answer, setAnswer] = useState(existing?.answer || "");
  const [explanation, setExplanation] = useState(existing?.explanation || "");

  useEffect(() => {
    if (existing) {
      setQuestion(existing.question);
      setOptions(existing.options.join(", "));
      setAnswer(existing.answer);
      setExplanation(existing.explanation);
    }
  }, [existing]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newQuestion: Question = {
      id: existing ? existing.id : Date.now(),
      question,
      options: options.split(",").map((o) => o.trim()),
      answer,
      explanation,
    };

    onAdd(newQuestion);
    setQuestion("");
    setOptions("");
    setAnswer("");
    setExplanation("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-md mt-6 w-full max-w-lg"
    >
      <h2 className="text-xl font-semibold mb-4 text-indigo-600">
        {existing ? "✏️ Edit Question" : "➕ Add New Question"}
      </h2>
      <div className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Question"
          className="border p-2 rounded"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Options (comma-separated)"
          className="border p-2 rounded"
          value={options}
          onChange={(e) => setOptions(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Correct Answer"
          className="border p-2 rounded"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          required
        />
        <textarea
          placeholder="Explanation"
          className="border p-2 rounded"
          value={explanation}
          onChange={(e) => setExplanation(e.target.value)}
          required
        />
        <div className="flex gap-3 justify-end mt-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-3 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600"
          >
            {existing ? "Update" : "Add"}
          </button>
        </div>
      </div>
    </form>
  );
};


export default QuestionForm;
