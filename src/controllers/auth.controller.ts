import { NextFunction, Request, Response } from "express";
import AuthService from "../services/auth.service";
import { sendResponse } from "../utils/sendResponse";
import { resCode } from "../constants/responseCode";
import { resMessage } from "../constants/responseMessage";
import redisClient from "../config/redisClient";
import { generateOtp } from "../utils/generateOTP";

class AuthController {
  // instance class
  private authservice = new AuthService();
  //define method
  signUp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.authservice.signUp(req.body);
      if (result) {
        return sendResponse(res, resMessage.CREATED, resCode.CREATED);
      }
    } catch (error) {
      next(error);
    }
  };
  VerifyEmail = async (req: Request, res: Response, next: NextFunction) => {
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
      const email = req.body.email;
    } catch (error) {
      next(error);
    }
  };
}

export default AuthController;
