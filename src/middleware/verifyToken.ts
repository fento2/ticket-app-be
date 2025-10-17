import { NextFunction, Request, Response } from "express";
import AppError from "../errors/appError";
import { ResMessage } from "../constants/responseMessage";
import { ResCode } from "../constants/responseCode";
import { verify } from "jsonwebtoken";

export const verifyToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppError(ResMessage.TOKEN_NOT_PROVIDED, ResCode.UNAUTHORIZED);
    }
    const token = authHeader.split(" ")[1];
    if (!token) {
      throw new AppError(ResMessage.TOKEN_NOT_FOUND, ResCode.UNAUTHORIZED);
    }
    if (!process.env.TOKEN_KEY) {
      throw new AppError(
        ResMessage.SERVER_MISSING_SECRET_KEY,
        ResCode.INTERNAL_SERVER_ERROR
      );
    }
    const checkToken = verify(token, process.env.TOKEN_KEY);
    res.locals.decript = checkToken;
    console.log(checkToken);
    next();
  } catch (error) {
    next(error);
  }
};
