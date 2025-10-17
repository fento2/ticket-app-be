import { Router } from "express";
import AuthController from "./auth.controller";
import {
  emailSchema,
  sessionIdSchema,
  signUpSchema,
  verifyOtpSchema,
} from "./auth.schema";
import { validatorSchema } from "../../middleware/validatorSchema";

class AuthRouter {
  private route: Router;
  private authController = new AuthController();

  constructor() {
    this.route = Router();
    this.initializeRouter();
  }

  private initializeRouter = (): void => {
    this.route.post(
      "/send-otp",
      validatorSchema(emailSchema, "body"),
      this.authController.sendOtp
    );
    this.route.post(
      "/verify-otp",
      validatorSchema(verifyOtpSchema, "body"),
      this.authController.verifyOtp
    );
    this.route.get(
      "/verify/:sessionId",
      validatorSchema(sessionIdSchema, "params"),
      this.authController.verifySessionId
    );
  };

  getRouter = () => {
    return this.route;
  };
}
export default AuthRouter;
