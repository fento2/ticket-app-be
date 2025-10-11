import { NextFunction, Request, Response } from "express";
import { ZodObject } from "zod";
import AppError from "../../errors/appError";
import { resCode } from "../../constants/responseCode";

export const validatorSchema =
  (schema: ZodObject) => (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = schema.safeParse(req.body);
      if (!result.success) {
        throw new AppError(result.error.issues as any, resCode.BAD_REQUEST);
      }
      res.locals.data = result.data;
      next();
    } catch (error) {
      next(error);
    }
  };
