import { Router } from "express";
import { successResponse } from "../../Common/Response/index.js";
import { login, signup } from "./Auth.service.js";

export const authRouter = Router();
authRouter.get("/", (req, res) => {
  successResponse({ res, message: "..Auth Page", status: 200 });
});
authRouter.post("/signup", async (req, res) => {
  const account = await signup(req.body);

  return successResponse({
    res,
    message: `User created Successfully`,
    status: 201,
    data: { account },
  });
});

authRouter.post("/login", async (req, res) => {
  const result = await login(req.body);
  return successResponse({
    res,
    data: result,
  });
});
