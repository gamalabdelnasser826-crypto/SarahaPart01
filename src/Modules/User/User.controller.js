import Router from "express";
import { renewToken } from "./User.Service.js";
import {
  authentication,
  successResponse,
  TokenTypeEnum,
} from "../../Common/index.js";

const userRouter = Router();

userRouter.get("/", authentication(), async (req, res) => {
  return successResponse({
    res,
    data: req.user,
  });
});

userRouter.post(
  "/renew-token",
  authentication(TokenTypeEnum.Refresh),
  async (req, res) => {
    const result = await renewToken(req.user);
    return successResponse({
      res,
      data: result,
    });
  },
);
export default userRouter;
