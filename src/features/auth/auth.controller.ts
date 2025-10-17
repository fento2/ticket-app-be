import { NextFunction, Request, Response } from "express";
import AuthService from "./auth.service";
import { sendResponse } from "../../utils/sendResponse";
import { ResCode } from "../../constants/responseCode";
import { ResMessage } from "../../constants/responseMessage";

class AuthController {
  private authservice = new AuthService();

  signUp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.authservice.signUp(req.body);
      return sendResponse(res, ResMessage.CREATED, ResCode.CREATED);
    } catch (error) {
      next(error);
    }
  };
  verifyEmail = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = res.locals.decript.id;
      const result = await this.authservice.verifyEmail(id);
      if (result) {
        return sendResponse(res, ResMessage.UPDATED, ResCode.OK);
      }
    } catch (error) {
      next(error);
    }
  };
  sendOtp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const sessionId = await this.authservice.sendOtp(res.locals.data);
      sendResponse(res, ResMessage.SUCCESS, ResCode.OK, { sessionId });
    } catch (error) {
      next(error);
    }
  };
  verifyOtp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.authservice.verifyOtp(res.locals.data);
      sendResponse(res, ResMessage.SUCCESS, ResCode.OK, result);
    } catch (error) {
      next(error);
    }
  };
  verifySessionId = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.authservice.verifySessionId(res.locals.data);
      sendResponse(res, ResMessage.SUCCESS, ResCode.NO_CONTENT);
    } catch (error) {
      next(error);
    }
  };
}

export default AuthController;
