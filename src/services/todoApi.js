const KEY = "todos";

const delay = () => new Promise((res) => setTimeout(res, 300));

export const getTodos = async () => {
  await delay();
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const getTodoById = async (id) => {
  await delay();
  const todos = JSON.parse(localStorage.getItem(KEY)) || [];
  return todos.find((t) => t.id === Number(id));
};

export const createTodo = async (todo) => {
  await delay();
  const todos = JSON.parse(localStorage.getItem(KEY)) || [];
  localStorage.setItem(KEY, JSON.stringify([...todos, todo]));
};

export const updateTodo = async (todo) => {
  await delay();
  const todos = JSON.parse(localStorage.getItem(KEY)) || [];
  localStorage.setItem(
    KEY,
    JSON.stringify(todos.map((t) => (t.id === todo.id ? todo : t)))
  );
};

export const deleteTodo = async (id) => {
  await delay();
  const todos = JSON.parse(localStorage.getItem(KEY)) || [];
  localStorage.setItem(KEY, JSON.stringify(todos.filter((t) => t.id !== id)));
};
