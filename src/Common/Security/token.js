import {
  TOKEN_SIGNATURE_ADMIN_ACCESS,
  TOKEN_SIGNATURE_ADMIN_REFRESH,
  TOKEN_SIGNATURE_USER_ACCESS,
  TOKEN_SIGNATURE_USER_REFRESH,
} from "../../../Config/config.service.js";
import { RoleEnum } from "../Enums/index.js";
import jwt from "jsonwebtoken";
export const getSignature = (role = RoleEnum.User) => {
  let refreshSignature = "";
  let accessSignature = "";
  switch (role) {
    case RoleEnum.Admin:
      refreshSignature = TOKEN_SIGNATURE_ADMIN_REFRESH;
      accessSignature = TOKEN_SIGNATURE_ADMIN_ACCESS;
      break;
    case RoleEnum.User:
      refreshSignature = TOKEN_SIGNATURE_USER_REFRESH;
      accessSignature = TOKEN_SIGNATURE_USER_ACCESS;
      break;
    default:
      refreshSignature = TOKEN_SIGNATURE_USER_REFRESH;
      accessSignature = TOKEN_SIGNATURE_USER_ACCESS;

      break;
  }
  return { accessSignature, refreshSignature };
};

export const generateToken = ({ payload = {}, signature, options = {} }) => {
  return jwt.sign(payload, signature, options);
};

export const verifyToken = ({ token, signature }) => {
  return jwt.verify(token, signature);
};
export const DecodeToken = (token) => {
  return jwt.decode(token);
};
