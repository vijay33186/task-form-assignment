import axios from "axios";

export const createTask = async (task) => {
  const response = await axios.post("https://jsonplaceholder.typicode.com/todos", task);
  return response.data;
};
