import { ResCode } from "../../constants/responseCode";
import AppError from "../../errors/appError";
import AuthRepository from "./auth.repository";
import {
  EmailInput,
  SessionIdInput,
  SignUpInput,
  VerifyOtpInput,
} from "./auth.schema";
import { ResMessage } from "../../constants/responseMessage";
import redisClient from "../../config/redisClient";
import { generateOtp } from "../../utils/generateOTP";
import { transport } from "../../config/nodeMailer";
import { sendOtpTemplate } from "../../templates/sendOtp.template";
import { randomUUID } from "crypto";

class AuthService {
  private authRepository = new AuthRepository();

  signUp = async (data: SignUpInput) => {
    const isEmailExist = await this.authRepository.findUserByEmail(data.email);
    if (isEmailExist) {
      throw new AppError(ResMessage.EMAIL_ALREADY_EXISTS, ResCode.CONFLICT);
    }
    const isUsernameExist = await this.authRepository.findUserByUsername(
      data.username
    );
    if (isUsernameExist) {
      throw new AppError(ResMessage.USERNAME_ALREADY_EXISTS, ResCode.CONFLICT);
    }
    const result = await this.authRepository.createUser(data);
    if (!result) {
      throw new AppError(
        ResMessage.CREATE_FAILED,
        ResCode.INTERNAL_SERVER_ERROR
      );
    }

    return result;
  };
  verifyEmail = async (id: number) => {
    const result = await this.authRepository.verifyEmail(id);
    if (!result) {
      throw new AppError(
        ResMessage.UPDATE_FAILED,
        ResCode.INTERNAL_SERVER_ERROR
      );
    }
    return result;
  };
  sendOtp = async ({ email }: EmailInput) => {
    const otp = generateOtp();
    const sessionId = randomUUID();
    await redisClient.set(
      `sessionId:${sessionId}`,
      JSON.stringify({
        email,
        otp,
        isVerified: false,
      }),
      {
        expiration: { type: "EX", value: 60 * 5 },
      }
    );
    await transport.sendMail({
      from: process.env.MAILSENDER,
      to: email,
      subject: `Your OTP Code`,
      text: `Kode OTP kamu adalah ${otp}`,
      html: sendOtpTemplate(email, otp),
    });
    return sessionId;
  };
  verifyOtp = async ({ otp, sessionId }: VerifyOtpInput) => {
    const storeSession = await redisClient.get(`sessionId:${sessionId}`);

    if (!storeSession) {
      throw new AppError(
        ResMessage.SESSION_EXPIRED_OR_NOT_FOUND,
        ResCode.NOT_FOUND
      );
    }
    const afterparse = JSON.parse(storeSession);
    console.log("otp", afterparse);
    if (afterparse.otp !== otp) {
      throw new AppError(ResMessage.OTP_INVALID, ResCode.UNPROCESSABLE_ENTITY);
    }
    await redisClient.set(
      `sessionId:${sessionId}`,
      JSON.stringify({
        email: afterparse.email,
        isVerified: true,
      }),
      {
        expiration: { type: "EX", value: 60 * 15 },
      }
    );
    return { email: afterparse.email, sessionId };
  };
  verifySessionId = async ({ sessionId }: SessionIdInput) => {
    const storeSession = await redisClient.get(`sessionId:${sessionId}`);

    if (!storeSession) {
      console.log("404");
      throw new AppError(
        ResMessage.SESSION_EXPIRED_OR_NOT_FOUND,
        ResCode.NOT_FOUND
      );
    }
    const afterparse = JSON.parse(storeSession);

    if (!afterparse.isVerified) {
      console.log("401");
      throw new AppError(ResMessage.UNAUTHORIZED, ResCode.UNAUTHORIZED);
    }
    return sessionId;
  };
}

export default AuthService;
