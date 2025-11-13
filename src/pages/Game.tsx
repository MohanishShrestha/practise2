import React, { useEffect, useState } from "react";
import { defaultQuestions } from "../data/defaultQuestions";
import type { Question } from "../data/defaultQuestions";
import QuestionCard from "../components/common/QuestionCard";
import QuestionForm from "../components/form/QuestionForm";
import QuestionList from "@/components/common/QuestionList";

const STORAGE_KEY = "typescript-questions";

const Game: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [showList, setShowList] = useState(false);

  // Load questions
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setQuestions(JSON.parse(saved));
    } else {
      setQuestions(defaultQuestions);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultQuestions));
    }
  }, []);

  const saveToStorage = (updated: Question[]) => {
    setQuestions(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  // Add or Edit question
  const addOrUpdateQuestion = (q: Question) => {
    let updated: Question[];

    if (editingQuestion) {
      updated = questions.map((item) => (item.id === q.id ? q : item));
    } else {
      updated = [...questions, { ...q, id: Date.now() }];
    }

    saveToStorage(updated);
    setEditingQuestion(null);
    setShowForm(false);
  };

  // Delete question
  const handleDelete = (id: number) => {
    const updated = questions.filter((q) => q.id !== id);
    saveToStorage(updated);
  };

  const handleEdit = (q: Question) => {
    setEditingQuestion(q);
    setShowForm(true);
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setFeedback("✅ Correct!");
    } else {
      setFeedback(`❌ Wrong! ${questions[current].explanation}`);
    }

    setTimeout(() => {
      if (current + 1 < questions.length) {
        setCurrent(current + 1);
        setFeedback(null);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setShowResult(false);
    setFeedback(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-indigo-100 to-blue-200 p-6">
      <h1 className="text-3xl font-bold mb-6 text-indigo-700">🎮 TypeQuest</h1>

      {/* Game Section */}
      {!showResult && questions.length > 0 && (
        <>
        {/* question dekhaune  */}
          <QuestionCard question={questions[current]} onAnswer={handleAnswer} />
          {feedback && <p className="mt-4 text-lg text-indigo-600">{feedback}</p>}
          <p className="mt-2 text-gray-600">
            Question {current + 1} / {questions.length}
          </p>
        </>
      )}

      {/* Result */}
      {showResult && (
        <div className="bg-white p-6 rounded-xl shadow-md text-center mt-4">
          <h2 className="text-2xl text-indigo-600 mb-2">🎉 Game Over</h2>
          <p className="text-lg mb-4">
            Score: {score} / {questions.length}
          </p>
          <button
            onClick={restart}
            className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600"
          >
            Restart
          </button>
        </div>
      )}

      {/* Buttons */}
      <div className="flex flex-wrap gap-3 mt-6 justify-center">
        <button
          onClick={() => setShowForm((p) => !p)}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-indigo-600"
        >
          {showForm ? "✖ Close Form" : "➕ Add Question"}
        </button>
        <button
          onClick={() => setShowList((p) => !p)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          {showList ? "✖ Hide List" : "📋 View All Questions"}
        </button>
        <button
            onClick={restart}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-indigo-600"
          >
            Restart
          </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <QuestionForm
          onAdd={addOrUpdateQuestion}
          existing={editingQuestion}
          onCancel={() => {
            setShowForm(false);
            setEditingQuestion(null);
          }}
        />
      )}
      

      {/* List */}
      {showList && (
        <QuestionList
          questions={questions}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default Game;
