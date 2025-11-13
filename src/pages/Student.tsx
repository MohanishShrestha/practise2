import Lists from "@/components/common/Lists";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";

const Student = () => {
  interface Student {
    id: number;
    name: string;
    age: number;
    grade: string;
  }
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState<number | "">("");
  const [grade, setGrade] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  // Load from localStorage
  useEffect(() => {
    const data = localStorage.getItem("students");
    if (data) setStudents(JSON.parse(data));
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (students.length > 0) {
      localStorage.setItem("students", JSON.stringify(students));
    }
  }, [students]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || age === "" || !grade) return;

    if (editId !== null) {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === editId
            ? { id: editId, name, age: age as number, grade }
            : student
        )
      );
      setEditId(null);
    } else {
      const newStudent: Student = {
        id: Date.now(),
        name,
        age: Number(age),
        grade,
      };
      setStudents((prev) => [newStudent, ...prev]);
    }
    setName("");
    setAge("");
    setGrade("");
  };

  const handleDelete = (id: number) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  };

  const handleEdit = (student: Student) => {
    setEditId(student.id);
    setName(student.name);
    setAge(student.age);
    setGrade(student.grade);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">
        🎓 Student Management
      </h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col md:flex-row gap-3 mb-6 border p-4 rounded-lg"
      >
        <Input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          placeholder="Age"
          type="number"
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
        />
        <Input
          placeholder="Grade"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        />
        <Button type="submit">{editId ? "Update" : "Add"}</Button>
      </form>

      <Lists students={students} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
};

export default Student;
