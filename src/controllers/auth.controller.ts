import { NextFunction, Request, Response } from "express";
import AuthService from "../services/auth.service";
import { sendRes } from "../utils/sendResponse";
import { resCode } from "../constants/responseCode";
import { ErrorMessage, resMessage } from "../constants/responseMessage";
import AuthRepository from "../repositories/auth.repository";
import AppError from "../errors/appError";

class AuthController {
  // instance class
  private authservice = new AuthService();
  private authRepository = new AuthRepository();
  //define method
  signUp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.authservice.signUp(req.body);
      sendRes(res, resMessage.CREATED, resCode.CREATED);
    } catch (error) {
      next(error);
    }
  };
  VerifyEmail = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = res.locals.decript.id;
      const result = await this.authRepository.verifyEmail(id);
      if (!result) {
        throw new AppError(
          ErrorMessage.UPDATE_FAILED,
          resCode.UNPROCESSABLE_ENTITY
        );
      }
      sendRes(res, resMessage.UPDATED, resCode.OK);
    } catch (error) {
      next(error);
    }
  };
}

export default AuthController;
