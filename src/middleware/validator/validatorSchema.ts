import { NextFunction, Request, Response } from "express";
import { ZodObject } from "zod";
import AppError from "../../errors/appError";
import { resCode } from "../../constants/responseCode";

export const validatorSchema =
  (schema: ZodObject) => (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = schema.safeParse(req.body);
      if (!result.success) {
        // ambil semua error messages
        const messages = result.error.issues.map((i) => i.message).join(", ");
        throw new AppError(messages, resCode.BAD_REQUEST);
      }

      // simpan data yang sudah di-parse ke res.locals.data
      res.locals.data = result.data;
      next();
    } catch (error) {
      next(error);
    }
  };
