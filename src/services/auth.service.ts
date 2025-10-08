import { resCode } from "../constants/responseCode";
import AppError from "../errors/appError";
import AuthRepository from "../repositories/auth.repository";
import { verifyEmailTemplate } from "../templates/verifyEmail.template";
import { generateToken } from "../utils/generateToken";
import { sendEmail } from "../utils/sendMail";
import { SignUpInput } from "../middleware/validation/auth.validation";
import { resMessage } from "../constants/responseMessage";
import { email } from "zod";
import redisClient from "../config/redisClient";
import { generateOtp } from "../utils/generateOTP";

class AuthService {
  private authRepository = new AuthRepository();

  signUp = async (data: SignUpInput) => {
    const isEmailExist = await this.authRepository.findUserByEmail(data.email);
    if (isEmailExist) {
      throw new AppError(resMessage.EMAIL_ALREADY_EXISTS, resCode.CONFLICT);
    }
    const isUsernameExist = await this.authRepository.findUserByUsername(
      data.username
    );
    if (isUsernameExist) {
      throw new AppError(resMessage.USERNAME_ALREADY_EXISTS, resCode.CONFLICT);
    }
    const result = await this.authRepository.createUser(data);
    if (!result) {
      throw new AppError(
        resMessage.CREATE_FAILED,
        resCode.INTERNAL_SERVER_ERROR
      );
    }
    const { newUser } = result;

    const token = generateToken(
      {
        id: newUser.id,
        email: newUser.email,
        username: newUser.username,
        isVerified: newUser.isVerified,
      },
      "15m"
    );
    const subject = "Verify Your Email";
    const urlFe = `${process.env.BASIC_URL_FE}/verify/${token}`;
    const html = verifyEmailTemplate(
      `${newUser.firstName} ${newUser.lastName}`,
      urlFe
    );
    await sendEmail(newUser.email, subject, html);

    return result;
  };
  verifyEmail = async (id: number) => {
    const result = await this.authRepository.verifyEmail(id);
    if (!result) {
      throw new AppError(
        resMessage.UPDATE_FAILED,
        resCode.INTERNAL_SERVER_ERROR
      );
    }
    return result;
  };
  sendOtp = async (email: string) => {
    const otp = generateOtp();
    const result = await redisClient.set(email, otp, {
      expiration: { type: "EX", value: 60 * 5 },
    });
    console.log(result);
    return result;
  };
}

export default AuthService;
