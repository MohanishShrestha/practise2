import React from "react";
import TodoInput from "./components/todo/TodoInput";
import TodoList from "./components/todo/TodoList";
import { TodoProvider } from "./contexts/TodoContext";
import Navbar from "./components/common/Navbar";

const App: React.FC = () => {
  return (
    <TodoProvider>
      <Navbar />
      <div className="max-w-3xl mx-auto mt-10 p-4">
        <h1 className="text-3xl font-bold text-center mb-4">📝 Todo List</h1>
        <TodoInput />
        <TodoList />
      </div>
    </TodoProvider>
  );
};

export default App;
