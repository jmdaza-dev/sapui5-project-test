import "dotenv/config";

import { get } from "env-var";

export const envs = {
  PORT: get("PORT").asPortNumber(),
  NODE_ENV: get("NODE_ENV").default("development").asString(),
  DB_USER: get("DB_USER").asString(),
  DB_PASSWORD: get("DB_PASSWORD").asString(),
  DB_HOST: get("DB_HOST").asString(),
  DB_NAME: get("DB_NAME").asString(),
  DB_PORT: get("DB_PORT").asPortNumber(),
};
