// src/config.ts
interface AppConfig {
  apiKey: string;
  token: string;
  baseURL: string;
}

const config: AppConfig = {
  apiKey: import.meta.env.VITE_TRELLO_API_KEY ?? "",
  token: import.meta.env.VITE_TRELLO_TOKEN ?? "",
  baseURL: import.meta.env.VITE_TRELLO_BASE_URL ?? "",
};

export default config;