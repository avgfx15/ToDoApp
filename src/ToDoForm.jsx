import React, { useState } from "react";

const ToDoForm = ({ handleNewTaskAddition }) => {
  // @ Declare State Variable For New Task
  const [newTask, setNewTask] = useState("");

  const handleChange = (value) => {
    setNewTask(value);
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();

    const newTaskData = {
      id: Date.now(),
      newTask: newTask,
      isDone: false,
    };

    handleNewTaskAddition(newTaskData);
    setNewTask("");
  };

  return (
    <div className="w-full mt-3">
      <form
        onSubmit={handleSubmitForm}
        className="flex items-center justify-center w-full"
      >
        <input
          type="text"
          placeholder="Add a new task"
          className="border border-gray-400 p-2 rounded-md w-lg"
          value={newTask}
          onChange={(e) => handleChange(e.target.value)}
        />
        <button
          className="ml-2 bg-blue-500 text-white p-2 rounded-md"
          type="submit"
        >
          Add Task
        </button>
      </form>
    </div>
  );
};

export default ToDoForm;
