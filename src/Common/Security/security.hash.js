import { genSalt, hash, compare } from "bcrypt";
import { SALT_ROUND } from "../../../Config/config.service.js";

export const generateHash = async ({
  plainText,
  salt = SALT_ROUND,
  minor = "b",
}) => {
  const generateSalt = await genSalt(parseInt(salt), minor);
  return await hash(plainText, generateSalt);
};

export const compareHashedValue = async ({ plainText, cipherText }) => {
  return await compare(plainText, cipherText);
};
