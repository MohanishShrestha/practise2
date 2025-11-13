import React, { useState } from "react";

const merge = <T extends object, U extends object>(obj1: T, obj2: U): T & U => {
  return {
    ...obj1,
    ...obj2,
  } as T & U;
};

type MergedType = {
  name: string;
  age: number;
  occupation: string;
  city: string;
};

const initialData: MergedType = {
  name: "Unknown",
  age: 0,
  occupation: "N/A",
  city: "N/A",
};

const Generic = () => {
  const [mergedData, setMergedData] = useState<MergedType>(initialData);

  const handleClick = () => {
    const objA = { name: "Alice", age: 30 };
    const objB = { occupation: "Engineer", city: "NYC" };

    const mergedObject = merge(objA, objB);

    setMergedData(mergedObject);

    console.log("Merged Object calculated:", mergedObject);
  };

  //   next one here is Mapped Types and it helps in transforming existing types to create new ones and readonly, optional
  interface User {
    id: number;
    name: string;
    email: string;
  }

  type ReadonlyUser = {
    readonly [K in keyof User]: User[K];
  };

  type OptionalUser = {
    [K in keyof User]?: User[K];
  };

  const user1: ReadonlyUser = {
    id: 1,
    name: "John",
    email: "john@example.com",
  };
  console.log("user1= ", user1);
  const user2: OptionalUser = { name: "Alice" };
  console.log("user2= ", user2);

  //   next one ?   Conditional Types it hepls in type checking validating etc
  const checkValueForString = (value: unknown): "yes" | "no" => {
    if (typeof value === "string") {
      return "yes";
    }
    return "no";
  };

  const myValue1 = "I am a string";
  const myValue2 = 42;
  console.log(myValue1);
  console.log("Is myValue1 a string?", checkValueForString(myValue1));
  console.log(myValue2);
  console.log(".......");

  console.log("Is myValue2 a string?", checkValueForString(myValue2));

  return (
    <div className="flex flex-col justify-center items-center h-screen space-y-4">
      <button
        onClick={handleClick}
        className="border bg-black text-white flex p-2 rounded-3xl hover:bg-green-500 transition-colors"
      >
        Click to Merge Data
      </button>

      <p className="text-xl font-semibold">Your name is: {mergedData.name}</p>
      <p className="text-lg">Occupation: {mergedData.occupation}</p>
      <p className="text-lg">City: {mergedData.city}</p>
      <p className="text-lg">Age: {mergedData.age}</p>
    </div>
  );
};

export default Generic;
