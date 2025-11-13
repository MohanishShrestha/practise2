import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useTodos } from "../../contexts/TodoContext";

const TodoInput = () => {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState("");
  const { addTodo } = useTodos();

  const handleAdd = () => {
    if (title.trim() && description.trim()) {
      addTodo(title, description);
      setTitle("");
      setDescription("");
    }
  };

  return (
    <div className="flex flex-col gap-2 mt-4">
      <Input
        type="text"
        placeholder="Todo title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
      />
      <Input
        type="text"
        placeholder="Todo description..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
      />
      <Button onClick={handleAdd}>Add Todo</Button>
    </div>
  );
};

export default TodoInput;
