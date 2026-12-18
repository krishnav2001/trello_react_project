import axios from "axios";
import config from "../config";

export const trelloClient = axios.create({
  baseURL: config.baseURL,
  params: {
    key: config.apiKey,
    token: config.token,
  },
});
