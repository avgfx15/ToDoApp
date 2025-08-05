import React from "react";

import { MdDelete, MdCheck } from "react-icons/md";

const ToDoList = ({ handleDeleteTask, handleTaskDone, task }) => {
  return (
    <li className="text-2xl font-bold list-none flex justify-between items-center gap-5 p-3 bg-white rounded-md shadow-md my-2 mx-5">
      <p className={task.isDone ? "line-through text-red-800" : ""}>
        {task.newTask}
      </p>
      <div className="order-last">
        <button className="p-2 border-2 border-gray-200 hover:bg-red-100 rounded-md shadow-2xl">
          <MdCheck
            className={
              task.isDone
                ? "text-red-800 text-3xl bg-red-800"
                : "text-green-500 text-3xl"
            }
            onClick={() => handleTaskDone(task.id)}
          />
        </button>
        <button
          className="p-2 border-2 border-gray-200 hover:bg-red-100 rounded-md shadow-2xl"
          onClick={() => handleDeleteTask(task.id)}
        >
          <MdDelete className="text-red-500 text-3xl" />
        </button>
      </div>
    </li>
  );
};

export default ToDoList;
