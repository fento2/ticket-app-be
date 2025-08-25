import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import express, { Application, NextFunction, Request, Response } from "express";
import errorController from "./errors/error.controller";
import AuthRouter from "./routers/auth.router";
import cookieParse from "cookie-parser";
import { resCode } from "./constants/responseCode";
import { ErrorMessage } from "./constants/responseMessage";
import AppError from "./errors/appError";
const PORT: string = process.env.PORT || "8181";

class App {
  private app: Application;

  constructor() {
    this.app = express();
    this.configure();
    this.route();
    this.errorHandler();
  }

  private configure = (): void => {
    this.app.use(
      cors({
        origin: process.env.BASIC_URL_FE, // frontend
        credentials: true,
      })
    );
    this.app.use(cookieParse());
    this.app.use(express.json());
  };
  private route = (): void => {
    const authRouter = new AuthRouter();

    this.app.get("/", (req: Request, res: Response, next: NextFunction) => {
      res.status(200).send("<h1>Test Tiket Backend</h1>");
    });
    this.app.use("/auth", authRouter.getRouter());
    this.app.use((req: Request, res: Response, next: NextFunction) => {
      throw new AppError(ErrorMessage.NOT_FOUND, resCode.BAD_REQUEST);
    });
  };

  private errorHandler = (): void => {
    this.app.use(errorController);
  };
  start = (): void => {
    this.app.listen(PORT, () => {
      this.app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
      });
    });
  };
}
export default App;
