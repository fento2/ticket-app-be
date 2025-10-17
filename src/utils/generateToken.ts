import { sign } from "jsonwebtoken";
import { ResMessage } from "../constants/responseMessage";
import { ResCode } from "../constants/responseCode";
import AppError from "../errors/appError";

interface IObjectToken {
  id: number;
  email: string;
  isVerified: boolean;
}
type TimeUnit = `${number}${"s" | "m" | "h" | "d" | "w" | "y"}`;
export const generateToken = (
  objectToken: IObjectToken,
  expiresIn: TimeUnit
) => {
  if (!process.env.TOKEN_KEY) {
    throw new AppError(
      ResMessage.SERVER_MISSING_SECRET_KEY,
      ResCode.INTERNAL_SERVER_ERROR
    );
  }
  return sign(objectToken, process.env.TOKEN_KEY, { expiresIn });
};
