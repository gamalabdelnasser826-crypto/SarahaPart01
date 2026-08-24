import { KEY_ENCRYPTION } from "../../../Config/config.service.js";
import {
  generateHash,
  NotFoundException,
  ConflictException,
  compareHashedValue,
  TokenTypeEnum,
  getSignature,
  generateToken,
} from "../../Common/index.js";
import { create, findOne } from "../../DB/index.js";
import { UserModel } from "../../DB/Models/index.js";
import CryptoJs from "crypto-js";
import jwt from "jsonwebtoken";
///==============================================================================================================
export const signup = async (bodyData) => {
  const { userName, email, password, phone, DOB, gender } = bodyData;
  const emailExist = await findOne({ model: UserModel, filters: { email } });
  // const emailExist = await UserModel.findOne({ email });
  if (emailExist) {
    return ConflictException("Email already Exist");
  }
  // const [user] = await UserModel.create([bodyData]);
  const user = create({
    model: UserModel,
    data: {
      userName,
      email,
      password: await generateHash({ plainText: password }),
      phone: await CryptoJs.AES.encrypt(phone, KEY_ENCRYPTION).toString(),
      DOB,
      gender,
    },
  });
  return user;
};

export const login = async (bodyData) => {
  const { email, password } = bodyData;
  const userExist = await findOne({ model: UserModel, filters: { email } });
  // console.log(userExist);

  if (!userExist) {
    return NotFoundException("Invalid login credentials");
  }
  const isMatch = await compareHashedValue({
    plainText: password,
    cipherText: userExist.password,
  });

  if (!isMatch) {
    return NotFoundException("Invalid login credentials");
  }
  const { accessSignature, refreshSignature } = getSignature(userExist.role);

  const access_token = generateToken({
    signature: accessSignature,
    options: {
      audience: [TokenTypeEnum.Access, userExist.role],
      expiresIn: 60 * 15,
      subject: userExist._id.toString(),
    },
  });
  // const access_token = jwt.sign({ sub: userExist._id }, accessSignature, {
  //   audience: [TokenTypeEnum.Access, userExist.role],
  //   expiresIn: 60 * 15,

  // });
  const refresh_token = generateToken({
    signature: refreshSignature,
    options: {
      audience: [TokenTypeEnum.Refresh, userExist.role],
      expiresIn: "1y",
      subject: userExist._id.toString(),
    },
  });
  return { access_token, refresh_token };
};
