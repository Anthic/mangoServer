import { PropertyType } from "./../../node_modules/mongodb/src/mongo_types";
import dotenv from "dotenv";

dotenv.config();

export default {
  port: process.env.PORT,
  node_env: process.env.node_env,
  mongo_url: process.env.MONGO_URI,
};
