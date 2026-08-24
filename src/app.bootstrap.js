import express from "express";
import { SERVER_PORT } from "../Config/config.service.js";
import { checkDbConnection } from "./DB/db.connection.js";
import { authRouter, userRouter } from "./Modules/index.js";
import {
  globalErrorHandler,
  NotFoundException,
} from "./Common/Response/index.js";
import morgan from "morgan";

export const bootstrap = async () => {
  const app = express();
  //============Parsing Data ====================
  app.use(express.json());
  app.use(morgan("dev"));

  ///=================== DB  ====================
  await checkDbConnection();
  ///============== Routes ==================
  app.use("/auth", authRouter);
  app.use("/user", userRouter);

  //================= Not Found Page ============
  app.use("{/*dummy}", (req, res) => {
    return NotFoundException(
      `Invalid  URL ${req.url} with METHOD ${req.method} `,
    );
  });
  /// ============= Global Error Handler ========
  app.use(globalErrorHandler);

  app.listen(SERVER_PORT, () => {
    console.log(`Server is Running on Port::${SERVER_PORT} !! 🎉🎉🥷`);
  });
};
