import { NextFunction, Request, Response } from "express";
import { ZodObject } from "zod";
import AppError from "../errors/appError";
import { ResCode } from "../constants/responseCode";

export const validatorSchema =
  (schema: ZodObject, type: "body" | "params" | "query") =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log("test", req[type]);
      const result = schema.safeParse(req[type]);
      if (!result.success) {
        throw new AppError(result.error.issues as any, ResCode.BAD_REQUEST);
      }
      res.locals.data = result.data;
      next();
    } catch (error) {
      next(error);
    }
  };
