import { useState } from "react";
import { useTodos } from "../../contexts/TodoContext";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SearchBar from "./SearchBar";

const TodoList = () => {
  const {
    paginatedTodos,
    toggleTodo,
    deleteTodo,
    editTodo,
    currentPage,
    totalPages,
    nextPage,
    prevPage,
  } = useTodos();

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editedTitle, setEditedTitle] = useState("");
  const [editedDesc, setEditedDesc] = useState("");

  const handleEdit = (id: number, title: string, desc: string) => {
    setEditingId(id);
    setEditedTitle(title);
    setEditedDesc(desc);
  };

  const handleSave = (id: number) => {
    if (editedTitle.trim() && editedDesc.trim()) {
      editTodo(id, editedTitle, editedDesc);
      setEditingId(null);
    }
  };

  return (
    <div className="mt-6">
      <SearchBar />

      {paginatedTodos.length === 0 && (
        <p className="text-gray-500 text-center">No tasks found!</p>
      )}

      {paginatedTodos.map((todo) => (
        <Card key={todo.id} className="p-4 mb-3 shadow-sm">
          <CardContent className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-4">
                <Checkbox
                  checked={todo.completed}
                  onCheckedChange={() => toggleTodo(todo.id)}
                  className=" mt-4"
                />
                {editingId === todo.id ? (
                  <div className="flex flex-col gap-2 ml-3">
                    <Input
                      value={editedTitle}
                      onChange={(e) => setEditedTitle(e.target.value)}
                      placeholder="Edit title"
                      autoFocus
                    />
                    <Input
                      value={editedDesc}
                      onChange={(e) => setEditedDesc(e.target.value)}
                      placeholder="Edit description"
                    />
                  </div>
                ) : (
                  <div>
                    <h3
                      className={`font-semibold text-lg ${
                        todo.completed ? "line-through text-gray-400" : ""
                      }`}
                    >
                      {todo.title}
                    </h3>
                    <p
                      className={`text-sm ${
                        todo.completed ? "line-through text-gray-400" : ""
                      }`}
                    >
                      {todo.description}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                {editingId === todo.id ? (
                  <>
                    <Button size="sm" onClick={() => handleSave(todo.id)}>
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        handleEdit(todo.id, todo.title, todo.description)
                      }
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deleteTodo(todo.id)}
                    >
                      Delete
                    </Button>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Pagination Controls */}
      {paginatedTodos.length > 0 && (
        <div className="flex justify-between items-center pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={prevPage}
            disabled={currentPage === 1}
          >
            ← Prev
          </Button>
          <span className="text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={nextPage}
            disabled={currentPage === totalPages}
          >
            Next →
          </Button>
        </div>
      )}

      {/* 4-Column Card Section */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="overflow-hidden shadow-md">
            <img
              src={`https://picsum.photos/300/200?random=${i + 1}`}
              alt={`Random ${i + 1}`}
              className="w-full h-40 object-cover"
            />
            <CardContent className="p-4">
              <h3 className="font-semibold text-lg">Card Title {i + 1}</h3>
              <p className="text-sm text-gray-600">
                This is the description for card {i + 1}. You can replace this
                with real data later.
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TodoList;
