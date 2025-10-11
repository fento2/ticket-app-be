import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import express, { Application, NextFunction, Request, Response } from "express";
import errorCallback from "./errors/errorCallback";
import AuthRouter from "./routers/auth.router";
import cookieParse from "cookie-parser";
import { resCode } from "./constants/responseCode";
import { resMessage } from "./constants/responseMessage";
import AppError from "./errors/appError";
import redisClient from "./config/redisClient";

const PORT: string = process.env.PORT || "8181";

class App {
  private app: Application;

  constructor() {
    this.app = express();
    this.configure();
    this.route();
    this.errorHandler();
    this.connectRedis();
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
      return res.status(200).send("<h1>Test Tiket Backend</h1>");
    });
    this.app.use("/auth", authRouter.getRouter());
    this.app.use((req: Request, res: Response, next: NextFunction) => {
      throw new AppError(resMessage.NOT_FOUND, resCode.NOT_FOUND);
    });
  };

  private errorHandler = (): void => {
    this.app.use(errorCallback);
  };

  private connectRedis = async () => {
    try {
      await redisClient.connect();
      console.log("Redis connected");
    } catch (error) {
      console.log(error);
      process.exit(1); // hentikan server kalau Redis gagal
    }
  };
  start = (): void => {
    this.app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  };
}
export default App;
