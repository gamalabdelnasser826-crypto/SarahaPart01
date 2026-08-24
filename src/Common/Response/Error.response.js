import { NODE_ENV } from "../../../Config/config.service.js";

export const globalErrorHandler = (error, req, res, next) => {
  const statusCode = error.cause?.statusCode ?? 500;
  return NODE_ENV === "development"
    ? res
        .status(statusCode)
        .json({ errMsg: error.message, error, errStack: error.stack })
    : res
        .status(statusCode)
        .json({ errMsg: error.message || "something went wrong" });
};

// export const ErrorException = ({
//   message = "Fail",
//   cause: { statusCode = 500 },
// }) => {
//   throw new Error(message, cause);
// };

export const NotFoundException = (message) => {
  throw new Error(message, { cause: { statusCode: 404 } });
};
export const ConflictException = (message) => {
  throw new Error(message, { cause: { statusCode: 409 } });
};
export const UnAuthorizedException = (message) => {
  throw new Error(message, { cause: { statusCode: 401 } });
};
export const BadRequestException = (message) => {
  throw new Error(message, { cause: { statusCode: 400 } });
};
