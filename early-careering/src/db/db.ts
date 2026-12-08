import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as authSchema from "./auth-schema";
import * as jobSchema from "./job-schema";

const connection = mysql.createPool({
  host: process.env.DB_HOST,
  // port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

export const db = drizzle(connection, {
  schema: { ...authSchema, ...jobSchema },
  mode: "default",
});