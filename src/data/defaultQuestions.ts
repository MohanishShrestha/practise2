export interface Question {
  id: number;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export const defaultQuestions: Question[] = [
  {
    id: 1,
    question: "What is the correct TypeScript type for a variable that holds text?",
    options: ["number", "boolean", "string", "text"],
    answer: "string",
    explanation: "In TypeScript, text values are represented using the 'string' type.",
  },
  {
    id: 2,
    question: "Which of these defines a tuple in TypeScript?",
    options: [
      "let x: [string, number] = ['hello', 5]",
      "let x: (string, number) = ('hello', 5)",
      "let x = ['hello', 5]",
      "let x: tuple = ['hello', 5]",
    ],
    answer: "let x: [string, number] = ['hello', 5]",
    explanation: "Tuples in TypeScript use square brackets with specific type order.",
  },
];