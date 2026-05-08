import {ENV} from "./src/config/env.js";

export default {
    schema: "./src/DB/schema.js",
    out: "./src/DB/migrations",
    dialect: "postgresql",
    dbCredentials: {
      url: ENV.DATABASE_URL
    },
};