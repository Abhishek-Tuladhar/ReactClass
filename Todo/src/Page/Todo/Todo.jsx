import React, { useState } from "react";
import Header from "../../Components/Header/Header";
import { IoAddCircleOutline } from "react-icons/io5";
import { FaDeleteLeft } from "react-icons/fa6";

function Todo() {
  // To store what the user types
  const [task, setTask] = useState("");

  // To store the tasks
  const [todo, setTodo] = useState([]);

  //This is the add Function

  const addTodo = (e) => {
    e.preventDefault();

    if (task.trim() === "") return;

    setTodo([...todo, task]);
    setTask("");
  };

  const deleteTodo = (indexToDelete) => {
    const updatedTodos = todo.filter((_, index) => index !== indexToDelete);

    setTodo(updatedTodos);
  };

  return (
    <>
      <div className="flex flex-col justify-center align-center h-screen w-screen gap-8">
        <Header />

        <div className="flex flex-col justify-center items-center w-screen gap-4">
          <form onSubmit={addTodo}>
            <div className="flex justify-center items-center gap-8">
              <input
                type="text"
                placeholder="Add New Task"
                className="border-b-2 w-72 h-10 focus:outline-none"
                value={task}
                onChange={(e) => setTask(e.target.value)}
              />
              <button type="submit">
                <IoAddCircleOutline className="w-8 h-8 hover:cursor-pointer transition-transform duration-300 hover:scale-125" />
              </button>
            </div>
          </form>

          <div className="-ml-14 flex items-center justify-between">
            <ul>
              {todo.map((todo, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between w-72"
                >
                  {index + 1}. {todo}
                  <button onClick={() => deleteTodo(index)}>
                    <FaDeleteLeft className="w-8 h-8 hover:cursor-pointer transition-transform duration-300 hover:scale-125" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default Todo;
