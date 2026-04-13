import dotenv from "dotenv";
dotenv.config();

import { runMigrations } from "./lib/migrate.js";

runMigrations();
