import { Response } from "express";

export const sendRes = <T>(
  res: Response,
  message: string,
  statusCode: number,
  data?: T,
  token?: string
) => {
  return res.status(statusCode).json({
    result: { success: true, message, data, token },
  });
};
