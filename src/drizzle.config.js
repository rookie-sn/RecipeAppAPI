import {ENV} from "./config/env.js";

export default {
    schema: "./DB/schema.js",
    out: "./DB/migrations",
    dialect: "postgresql",
    dbcredentials: {
      url: ENV.DATABASE_URL
    },
};