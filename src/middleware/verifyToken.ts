import { NextFunction, Request, Response } from "express";
import AppError from "../errors/appError";
import { ErrorMessage } from "../constants/responseMessage";
import { resCode } from "../constants/responseCode";
import { verify } from "jsonwebtoken";

export const verifyToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.cookies.rememberMe;
    if (!token) {
      throw new AppError(ErrorMessage.INVALID_TOKEN, resCode.UNAUTHORIZED);
    }
    if (!process.env.TOKEN_KEY) {
      throw new AppError(
        ErrorMessage.SERVER_MISSING_SECRET_KEY,
        resCode.INTERNAL_SERVER_ERROR
      );
    }
    const checkToken = verify(token, process.env.TOKEN_KEY);

    res.locals.decript = checkToken;
    next();
  } catch (error) {
    next(error);
  }
};
