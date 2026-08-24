import mongoose from "mongoose";
import { DB_URL_LOCAL } from "../../Config/config.service.js";

export const checkDbConnection = async () => {
  try {
    await mongoose.connect(DB_URL_LOCAL);
    console.log(`DB connected Successfully 🎉🎉🎉🎆🤸`);
  } catch (error) {
    console.log(`Failed to connected on DB 🤦‍♂️🤦‍♂️`, error);
  }
};
