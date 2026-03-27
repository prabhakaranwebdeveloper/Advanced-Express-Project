import { UserInput } from "../validations/user.validation";

export const createUserService = (
  data: UserInput,
  file?: Express.Multer.File
) => {
  return {
    ...data,
    image: file?.filename || null,
  };
};