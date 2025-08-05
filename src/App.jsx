import React, { useEffect, useState } from "react";

import "./App.css";

import ToDoForm from "./ToDoForm";
import ToDoList from "./ToDoList";
import DateTime from "./DateTime";
import {
  getLocalStorageData,
  setLocalStorageData,
} from "./ToDoDataToLocalStorage";

const App = () => {
  // @ Declare State Variable For All Tasks
  const [allTasks, setAllTasks] = useState(() => getLocalStorageData());

  const handleNewTaskAddition = (newTaskValue) => {
    const { id, newTask, isDone } = newTaskValue;

    if (newTask.trim() === "") {
      alert("Please enter a task.");
      return;
    }

    const isTaskAlreadyExist = allTasks.some(
      (task) => task.newTask === newTask
    );

    if (isTaskAlreadyExist) {
      alert("Task already exists.");
      return;
    }

    // Logic to add the new task
    setAllTasks([...allTasks, { id, newTask, isDone }]); // Add the new task to the list
    console.log(allTasks);
  };

  // - Delete Task

  const handleDeleteTask = (taskToDeleteId) => {
    const updatedTasks = allTasks.filter((task) => task.id !== taskToDeleteId);
    setAllTasks(updatedTasks);
  };

  // - Clear All Tasks
  const handleDeleteAllTask = () => {
    setAllTasks([]);
  };

  // * handle Task Done
  const handleTaskDone = (taskId) => {
    const updatedTasks = allTasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, isDone: !task.isDone };
      }
      return task;
    });

    // + Store Data in State Variable
    setAllTasks(updatedTasks);
  };

  useEffect(() => {
    setLocalStorageData(allTasks);
  }, [allTasks]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-200 w-full">
      <h1 className="text-4xl font-bold my-3">To Do List</h1>
      <DateTime />
      <ToDoForm handleNewTaskAddition={handleNewTaskAddition} />
      <div className="mt-4 flex flex-col justify-center items-center w-full">
        <ul className="list-disc list-inside w-[80%]">
          {/* Map through allTasks to display each task */}
          {allTasks.map((task, index) => (
            <ToDoList
              task={task}
              index={index}
              key={task.id}
              taskDone={task.isDone}
              handleDeleteTask={handleDeleteTask}
              handleTaskDone={handleTaskDone}
            />
          ))}
        </ul>
        <button
          className="p-2 border-2 bg-red-700 border-gray-200 hover:bg-red-100 rounded-md shadow-2xl"
          onClick={handleDeleteAllTask}
        >
          <span className="text-white text-2xl">Clear All</span>
        </button>
      </div>
    </div>
  );
};

export default App;
