import axios from "axios";

const apiKey = import.meta.env.VITE_TRELLO_API_KEY;
const token = import.meta.env.VITE_TRELLO_TOKEN;

export const trelloClient = axios.create({
  baseURL: "https://api.trello.com/1",
  params: {
    key: apiKey,
    token: token,
  }
})
