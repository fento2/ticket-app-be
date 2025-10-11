import { NextFunction, Request, Response } from "express";
import AuthService from "../services/auth.service";
import { sendResponse } from "../utils/sendResponse";
import { resCode } from "../constants/responseCode";
import { resMessage } from "../constants/responseMessage";

class AuthController {
  private authservice = new AuthService();

  signUp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.authservice.signUp(req.body);
      return sendResponse(res, resMessage.CREATED, resCode.CREATED);
    } catch (error) {
      next(error);
    }
  };
  verifyEmail = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = res.locals.decript.id;
      const result = await this.authservice.verifyEmail(id);
      if (result) {
        return sendResponse(res, resMessage.UPDATED, resCode.OK);
      }
    } catch (error) {
      next(error);
    }
  };
  sendOtp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const email = res.locals.data.email;
      await this.authservice.sendOtp(email);
    } catch (error) {
      next(error);
    }
  };
}

export default AuthController;
