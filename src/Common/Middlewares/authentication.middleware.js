import { findOneById, UserModel } from "../../DB/index.js";
import { TokenTypeEnum } from "../Enums/token.enum.js";
import {
  BadRequestException,
  UnAuthorizedException,
} from "../Response/index.js";
import { DecodeToken, getSignature, verifyToken } from "../Security/index.js";

export const authentication = (token_type = TokenTypeEnum.Access) => {
  return async (req, res, next) => {
    const { authorization } = req.headers;
    const [BearerKey, token] = authorization.split(" ");

    const decodeToken = DecodeToken(token);
    const [tokenType, userRole] = decodeToken.aud;
    if (BearerKey !== "Bearer") {
      throw BadRequestException(`Invalid Bearer Key`);
    }
    if (tokenType != token_type) {
      return BadRequestException("Invalid token type");
    }
    const { accessSignature, refreshSignature } = getSignature(userRole);
    const verifiedToken = verifyToken({
      token: token,
      signature:
        token_type === TokenTypeEnum.Access
          ? accessSignature
          : refreshSignature,
    });

    const user = await findOneById({ model: UserModel, id: decodeToken.sub });
    if (!user) {
      return UnAuthorizedException("Please, Sign up again");
    }
    req.user = user;
    next();
  };
};
