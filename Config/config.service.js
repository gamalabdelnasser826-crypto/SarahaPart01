import { config } from "dotenv";
import { resolve } from "node:path";

export const NODE_ENV = process.env.NODE_ENV;

// const envPath = {
//   development: resolve("./config/.env.development"),
//   production: resolve("./config/.env.production"),
// };
// config({ path: envPath[NODE_ENV || "development"] });

const path =
  process.env.NODE_ENV === "development"
    ? resolve("./config/.env.development")
    : resolve("./config/.env.production");

config({ path });

export const SERVER_PORT = process.env.SERVER_PORT ?? 7000;
export const DB_URL_LOCAL = process.env.DB_URL_LOCAL;
export const SALT_ROUND = process.env.SALT_ROUND;
export const KEY_ENCRYPTION = process.env.KEY_ENCRYPTION;
export const TOKEN_SIGNATURE_ADMIN_ACCESS =
  process.env.TOKEN_SIGNATURE_ADMIN_ACCESS;
export const TOKEN_SIGNATURE_USER_ACCESS =
  process.env.TOKEN_SIGNATURE_USER_ACCESS;
export const TOKEN_SIGNATURE_USER_REFRESH =
  process.env.TOKEN_SIGNATURE_USER_REFRESH;
export const TOKEN_SIGNATURE_ADMIN_REFRESH =
  process.env.TOKEN_SIGNATURE_ADMIN_REFRESH;
