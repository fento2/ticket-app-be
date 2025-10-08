import { sign } from "jsonwebtoken";
import { resMessage } from "../constants/responseMessage";
import { resCode } from "../constants/responseCode";
import AppError from "../errors/appError";

interface IObjectToken {
  id: number;
  email: string;
  username: string;
  isVerified: boolean;
}
type TimeUnit = `${number}${"s" | "m" | "h" | "d" | "w" | "y"}`;
export const generateToken = (
  objectToken: IObjectToken,
  expiresIn: TimeUnit
) => {
  if (!process.env.TOKEN_KEY) {
    throw new AppError(
      resMessage.SERVER_MISSING_SECRET_KEY,
      resCode.INTERNAL_SERVER_ERROR
    );
  }
  return sign(objectToken, process.env.TOKEN_KEY, { expiresIn });
};
