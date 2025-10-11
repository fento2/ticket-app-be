import { customAlphabet } from "nanoid";

export const generateOtp = () => {
  const nanoid = customAlphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", 6);
  return nanoid();
};
