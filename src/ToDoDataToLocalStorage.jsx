export const ToDoTaskKey = "ToDoTaskKey";

export const getLocalStorageData = () => {
  const storedData = localStorage.getItem(ToDoTaskKey);
  if (storedData) {
    return JSON.parse(storedData);
  }
  return [];
};

export const setLocalStorageData = (data) => {
  localStorage.setItem(ToDoTaskKey, JSON.stringify(data));
};

export const deleteLocalStorageData = () => {
  localStorage.removeItem(ToDoTaskKey);
};
