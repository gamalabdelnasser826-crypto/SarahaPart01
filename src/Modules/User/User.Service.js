import {
  TokenTypeEnum,
  generateToken,
  getSignature,
} from "../../Common/index.js";

export const renewToken = async (userData) => {
  const { accessSignature } = getSignature(userData.role);
  const newAccessToken = generateToken({
    signature: accessSignature,
    options: {
      audience: [userData.role, TokenTypeEnum.Access],
      expiresIn: 60 * 15,
      subject: userData._id.toString(),
    },
  });

  return newAccessToken;
};
