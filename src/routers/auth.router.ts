import { Router } from "express";
import AuthController from "../controllers/auth.controller";
import { signUpSchema } from "../middleware/validations/auth.validation";
import { validatorSchema } from "../middleware/validator/validatorSchema";

class AuthRouter {
  private route: Router;
  private authController = new AuthController();

  constructor() {
    this.route = Router();
    this.initializeRouter();
  }

  private initializeRouter = (): void => {
    this.route.post(
      "/sign-up",
      validatorSchema(signUpSchema),
      this.authController.signUp
    );
  };

  getRouter = () => {
    return this.route;
  };
}
export default AuthRouter;
